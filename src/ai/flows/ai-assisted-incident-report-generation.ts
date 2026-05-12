"use server";
/**
 * @fileOverview This file implements a Genkit flow for generating comprehensive incident reports.
 *
 * - generateIncidentReport - A function that generates an incident report based on provided incident details.
 * - IncidentReportInput - The input type for the generateIncidentReport function.
 * - IncidentReportOutput - The return type for the generateIncidentReport function.
 */

import { ai } from "@/ai/genkit";
import { z } from "genkit";

const IncidentReportInputSchema = z.object({
  incidentId: z.string().describe("Unique identifier for the incident."),
  title: z.string().describe("A brief title for the incident."),
  description: z.string().describe("A detailed description of the incident."),
  rootCause: z.string().describe("The identified root cause of the incident."),
  resolutionSteps: z
    .string()
    .describe("Detailed steps taken to resolve the incident."),
  impactAnalysis: z
    .string()
    .describe("Analysis of the impact on services or users."),
  timeline: z
    .array(z.string())
    .describe("A chronological list of events related to the incident."),
  severity: z
    .enum(["CRITICAL", "HIGH", "MEDIUM", "LOW", "INFORMATIONAL"])
    .describe("The severity level of the incident."),
  detectionTime: z
    .string()
    .describe("Timestamp when the incident was detected."),
  resolutionTime: z
    .string()
    .describe("Timestamp when the incident was resolved."),
  aiConfidenceScore: z
    .number()
    .min(0)
    .max(100)
    .describe("AI confidence score for the incident analysis."),
});
export type IncidentReportInput = z.infer<typeof IncidentReportInputSchema>;

const IncidentReportOutputSchema = z.object({
  report: z
    .string()
    .describe("The comprehensive incident report in Markdown format."),
});
export type IncidentReportOutput = z.infer<typeof IncidentReportOutputSchema>;

export async function generateIncidentReport(
  input: IncidentReportInput,
): Promise<IncidentReportOutput> {
  return incidentReportGenerationFlow(input);
}

const incidentReportPrompt = ai.definePrompt({
  name: "incidentReportPrompt",
  input: { schema: IncidentReportInputSchema },
  output: { schema: IncidentReportOutputSchema },
  prompt: `You are an expert SRE and incident report writer. Your task is to generate a comprehensive and professional incident report based on the provided details.

Structure the report with the following sections in Markdown format:

# Incident Report - Incident ID: {{{incidentId}}}

## 1. Incident Summary
Provide a concise overview of the incident, its impact, and resolution.

### Title:
{{{title}}}

### Description:
{{{description}}}

### Severity:
{{{severity}}}

### Detection Time:
{{{detectionTime}}}

### Resolution Time:
{{{resolutionTime}}}

## 2. Incident Timeline
List the key events and timestamps in chronological order.

{{#each timeline}}
- {{{this}}}
{{/each}}

## 3. Root Cause Analysis
Explain the identified root cause of the incident.

{{{rootCause}}}

## 4. Impact Analysis
Detail the impact of the incident on services, users, and business operations.

{{{impactAnalysis}}}

## 5. Resolution Steps
Describe the actions taken to resolve the incident.

{{{resolutionSteps}}}

## 6. AI-Generated Insights
Provide additional insights or observations, including the AI's confidence in its analysis.
AI Confidence Score: {{{aiConfidenceScore}}}%.
`,
});

const incidentReportGenerationFlow = ai.defineFlow(
  {
    name: "incidentReportGenerationFlow",
    inputSchema: IncidentReportInputSchema,
    outputSchema: IncidentReportOutputSchema,
  },
  async (input) => {
    const { output } = await incidentReportPrompt(input);
    return output!;
  },
);
