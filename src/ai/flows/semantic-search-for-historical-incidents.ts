"use server";
/**
 * @fileOverview This file implements a Genkit flow for semantically searching and retrieving historical incidents.
 *
 * - semanticSearchForHistoricalIncidents - A function that handles the semantic search process.
 * - SemanticSearchForHistoricalIncidentsInput - The input type for the semanticSearchForHistoricalIncidents function.
 * - SemanticSearchForHistoricalIncidentsOutput - The return type for the semanticSearchForHistoricalIncidents function.
 */

import { ai } from "@/ai/genkit";
import { z } from "genkit";

const HistoricalIncidentSchema = z.object({
  id: z.string().describe("Unique identifier for the historical incident."),
  description: z.string().describe("Description of the past incident."),
  rootCause: z
    .string()
    .describe("Root cause identified for the past incident."),
  resolution: z
    .string()
    .describe("Resolution steps taken for the past incident."),
  similarityScore: z
    .number()
    .describe(
      "A numerical score indicating similarity to the current incident, typically between 0 and 1.",
    ),
});

const SemanticSearchForHistoricalIncidentsInputSchema = z.object({
  incidentDescription: z
    .string()
    .describe(
      "A detailed description of the current incident requiring historical context.",
    ),
});
export type SemanticSearchForHistoricalIncidentsInput = z.infer<
  typeof SemanticSearchForHistoricalIncidentsInputSchema
>;

const SemanticSearchForHistoricalIncidentsOutputSchema = z.object({
  historicalIncidents: z
    .array(HistoricalIncidentSchema)
    .describe(
      "A list of historical incidents similar to the current one, including their resolutions.",
    ),
});
export type SemanticSearchForHistoricalIncidentsOutput = z.infer<
  typeof SemanticSearchForHistoricalIncidentsOutputSchema
>;

// This tool would typically integrate with an ElasticSearch instance configured for vector search.
// For this implementation, it returns mock data based on keyword matching.
const searchHistoricalIncidentsTool = ai.defineTool(
  {
    name: "searchHistoricalIncidents",
    description:
      "Searches for historical incidents similar to the provided description and returns their details and resolutions.",
    inputSchema: z.object({
      query: z
        .string()
        .describe("The description of the current incident to search for."),
    }),
    outputSchema: z.array(HistoricalIncidentSchema),
  },
  async (input) => {
    // In a real application, this would call an ElasticSearch service
    // to perform a semantic search based on the query, vectorize the query,
    // and retrieve similar incidents based on vector similarity.
    // For this implementation, we return mock data.
    console.log(
      `Tool: Searching historical incidents for query: "${input.query}"`,
    );
    const mockIncidents = [
      {
        id: "INC-2023-001",
        description:
          "High CPU utilization on EC2 instances in us-east-1 leading to service degradation.",
        rootCause:
          "Misconfigured auto-scaling group causing insufficient capacity during peak load.",
        resolution:
          "Adjusted auto-scaling policies to proactively scale up based on predicted load and increased instance types.",
        similarityScore: 0.95,
      },
      {
        id: "INC-2022-045",
        description:
          "Database connection timeouts occurring frequently across multiple services. Services becoming unresponsive.",
        rootCause:
          "Connection pool exhaustion due to improper connection handling in application code and high transaction volume.",
        resolution:
          "Implemented connection pooling best practices, optimized database queries, and performed code review to fix resource leaks.",
        similarityScore: 0.88,
      },
      {
        id: "INC-2023-010",
        description:
          "API Gateway returning 504 Gateway Timeout errors for certain endpoints.",
        rootCause:
          "Backend microservice unresponsive due to a memory leak, causing requests to queue and timeout at the gateway.",
        resolution:
          "Identified and fixed memory leak in microservice, implemented health checks, and configured circuit breakers.",
        similarityScore: 0.79,
      },
      {
        id: "INC-2023-022",
        description:
          "Kubernetes pod crash loop back-off due to out-of-memory errors.",
        rootCause:
          "Application in pod exceeding memory limits due to inefficient caching mechanism.",
        resolution:
          "Optimized application caching, increased pod memory limits, and set up horizontal pod autoscaling.",
        similarityScore: 0.82,
      },
    ];

    const lowerCaseQuery = input.query.toLowerCase();
    const filteredIncidents = mockIncidents.filter(
      (incident) =>
        incident.description.toLowerCase().includes(lowerCaseQuery) ||
        incident.rootCause.toLowerCase().includes(lowerCaseQuery),
    );

    // If no direct keyword matches, return a subset of all incidents to simulate some relevant results
    // as semantic search would likely find something, even if not a direct keyword match.
    return filteredIncidents.length > 0
      ? filteredIncidents
      : mockIncidents.slice(0, 2);
  },
);

const semanticSearchForHistoricalIncidentsPrompt = ai.definePrompt({
  name: "semanticSearchForHistoricalIncidentsPrompt",
  input: { schema: SemanticSearchForHistoricalIncidentsInputSchema },
  output: { schema: SemanticSearchForHistoricalIncidentsOutputSchema },
  tools: [searchHistoricalIncidentsTool],
  system: `You are an expert SRE assistant. Your primary task is to help a user by semantically searching for and retrieving historical incidents similar to the one they describe.

You MUST use the 'searchHistoricalIncidents' tool to find relevant historical incidents. If no incidents are found by the tool, return an empty array for 'historicalIncidents'.
Once you have retrieved the historical incidents using the tool, present them directly in the specified JSON format, without adding any conversational text or explanation. Ensure the output strictly conforms to the provided schema.`,
  prompt: `Find historical incidents similar to the following current incident:
Current incident description: {{{incidentDescription}}}`,
});

const semanticSearchForHistoricalIncidentsFlow = ai.defineFlow(
  {
    name: "semanticSearchForHistoricalIncidentsFlow",
    inputSchema: SemanticSearchForHistoricalIncidentsInputSchema,
    outputSchema: SemanticSearchForHistoricalIncidentsOutputSchema,
  },
  async (input) => {
    const { output } = await semanticSearchForHistoricalIncidentsPrompt(input);
    return output!;
  },
);

export async function semanticSearchForHistoricalIncidents(
  input: SemanticSearchForHistoricalIncidentsInput,
): Promise<SemanticSearchForHistoricalIncidentsOutput> {
  return semanticSearchForHistoricalIncidentsFlow(input);
}
