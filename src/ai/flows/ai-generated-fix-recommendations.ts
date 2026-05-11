'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating AI-powered fix recommendations
 * and ready-to-run commands for SREs during incident review.
 *
 * - generateFixRecommendations - A function that orchestrates the generation of fix recommendations and commands.
 * - GenerateFixRecommendationsInput - The input type for the generateFixRecommendations function.
 * - GenerateFixRecommendationsOutput - The return type for the generateFixRecommendations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateFixRecommendationsInputSchema = z.object({
  incidentDescription: z
    .string()
    .describe('A brief description of the current incident.'),
  rootCause: z
    .string()
    .describe('The identified root cause of the incident.'),
  relatedLogs: z
    .string()
    .describe('Relevant log snippets or full log data for context.'),
  previousSimilarIncidents: z
    .array(z.string())
    .optional()
    .describe(
      'Optional: Descriptions of similar past incidents for additional context and learning.'
    ),
});
export type GenerateFixRecommendationsInput = z.infer<
  typeof GenerateFixRecommendationsInputSchema
>;

const GenerateFixRecommendationsOutputSchema = z.object({
  suggestedFixes: z
    .string()
    .describe('Detailed, actionable steps for resolving the incident.'),
  generatedCommands: z
    .array(z.string())
    .describe('A list of ready-to-run command-line instructions.'),
  rollbackSteps: z
    .string()
    .describe('Steps to revert the changes if the applied fix fails.'),
});
export type GenerateFixRecommendationsOutput = z.infer<
  typeof GenerateFixRecommendationsOutputSchema
>;

export async function generateFixRecommendations(
  input: GenerateFixRecommendationsInput
): Promise<GenerateFixRecommendationsOutput> {
  return generateFixRecommendationsFlow(input);
}

const generateFixRecommendationsPrompt = ai.definePrompt({
  name: 'generateFixRecommendationsPrompt',
  input: { schema: GenerateFixRecommendationsInputSchema },
  output: { schema: GenerateFixRecommendationsOutputSchema },
  prompt: `You are an expert Site Reliability Engineer (SRE) and DevOps specialist.
Your task is to analyze an incident and provide clear, actionable fix recommendations, along with ready-to-run commands and rollback steps.

Use the following information to formulate your response:

Incident Description: {{{incidentDescription}}}
Root Cause: {{{rootCause}}}
Related Logs:
---
{{{relatedLogs}}}
---

{{#if previousSimilarIncidents}}
Previous Similar Incidents:
{{#each previousSimilarIncidents}}
- {{{this}}}
{{/each}}
{{/if}}

Based on the provided information, generate:
1.  Detailed steps for suggested fixes.
2.  A list of ready-to-run command-line instructions (e.g., gcloud, kubectl, shell commands).
3.  Clear rollback steps in case the fix does not resolve the issue or causes further problems.

Ensure the generated commands are accurate and directly executable. Be concise and focus on immediate resolution.`,
});

const generateFixRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateFixRecommendationsFlow',
    inputSchema: GenerateFixRecommendationsInputSchema,
    outputSchema: GenerateFixRecommendationsOutputSchema,
  },
  async (input) => {
    const { output } = await generateFixRecommendationsPrompt(input);
    return output!;
  }
);
