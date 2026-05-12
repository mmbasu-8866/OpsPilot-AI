"use server";
/**
 * @fileOverview This file implements a Genkit flow for AI-driven incident detection and root cause analysis from cloud logs.
 *
 * - detectAndAnalyzeIncident - A function that processes cloud logs to detect incidents and explain their probable root cause.
 * - DetectAndAnalyzeIncidentInput - The input type for the detectAndAnalyzeIncident function.
 * - DetectAndAnalyzeIncidentOutput - The return type for the detectAndAnalyzeIncident function.
 */

import { ai } from "@/ai/genkit";
import { z } from "genkit";

const DetectAndAnalyzeIncidentInputSchema = z.object({
  logEntries: z
    .array(z.string())
    .describe("An array of recent cloud log entries, each as a string."),
});
export type DetectAndAnalyzeIncidentInput = z.infer<
  typeof DetectAndAnalyzeIncidentInputSchema
>;

const DetectAndAnalyzeIncidentOutputSchema = z.object({
  isIncident: z
    .boolean()
    .describe(
      "True if an incident or significant anomaly is detected in the logs, false otherwise.",
    ),
  incidentSummary: z
    .string()
    .describe(
      "A concise summary of the detected incident or anomaly. Empty if no incident is detected.",
    ),
  rootCauseExplanation: z
    .string()
    .describe(
      "A detailed explanation of the probable root cause of the incident based on the log entries. Empty if no incident is detected.",
    ),
});
export type DetectAndAnalyzeIncidentOutput = z.infer<
  typeof DetectAndAnalyzeIncidentOutputSchema
>;

export async function detectAndAnalyzeIncident(
  input: DetectAndAnalyzeIncidentInput,
): Promise<DetectAndAnalyzeIncidentOutput> {
  return detectAndAnalyzeIncidentFlow(input);
}

const incidentDetectionAndRootCausePrompt = ai.definePrompt({
  name: "incidentDetectionAndRootCausePrompt",
  input: { schema: DetectAndAnalyzeIncidentInputSchema },
  output: { schema: DetectAndAnalyzeIncidentOutputSchema },
  prompt: `You are an expert Site Reliability Engineer (SRE) assistant. Your task is to analyze a stream of cloud log entries, identify if there is a detected incident or a significant anomaly, and if so, determine its probable root cause.\n\nAnalyze the following log entries. Look for errors, warnings, unexpected patterns, or any indicators of system degradation or failure.\n\nIf you detect an incident or a significant anomaly:\n1. Set 'isIncident' to true.\n2. Provide a 'incidentSummary' that concisely describes the issue.\n3. Provide a 'rootCauseExplanation' that details the probable root cause of the incident based on the log evidence. Be specific and explain your reasoning.\n\nIf no incident or significant anomaly is detected:\n1. Set 'isIncident' to false.\n2. Leave 'incidentSummary' and 'rootCauseExplanation' as empty strings.\n\nLog Entries:\n\`\`\`\n{{#each logEntries}}\n{{{this}}}\n{{/each}}\n\`\`\`\n`,
});

const detectAndAnalyzeIncidentFlow = ai.defineFlow(
  {
    name: "detectAndAnalyzeIncidentFlow",
    inputSchema: DetectAndAnalyzeIncidentInputSchema,
    outputSchema: DetectAndAnalyzeIncidentOutputSchema,
  },
  async (input) => {
    const { output } = await incidentDetectionAndRootCausePrompt(input);
    return output!;
  },
);
