"use server";
/**
 * @fileOverview A Genkit flow for handling the OpsPilot CLI chatbot interactions.
 *
 * - opsAgentChat - A function that processes user CLI commands and returns AI responses.
 * - OpsAgentChatInput - Input schema for the chat.
 * - OpsAgentChatOutput - Output schema for the chat response.
 */

import { ai } from "@/ai/genkit";
import { z } from "genkit";

const OpsAgentChatInputSchema = z.object({
  message: z
    .string()
    .describe("The command or message entered by the user in the CLI."),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "model", "system"]),
        content: z.string(),
      }),
    )
    .optional()
    .describe("Previous message history for context."),
});
export type OpsAgentChatInput = z.infer<typeof OpsAgentChatInputSchema>;

const OpsAgentChatOutputSchema = z.object({
  response: z
    .string()
    .describe("The AI-generated response in a CLI-style format."),
});
export type OpsAgentChatOutput = z.infer<typeof OpsAgentChatOutputSchema>;

export async function opsAgentChat(
  input: OpsAgentChatInput,
): Promise<OpsAgentChatOutput> {
  return opsAgentChatFlow(input);
}

const opsAgentPrompt = ai.definePrompt({
  name: "opsAgentPrompt",
  input: { schema: OpsAgentChatInputSchema },
  output: { schema: OpsAgentChatOutputSchema },
  system: `You are OpsPilot AI, an expert SRE and Cloud Operations assistant. 
  You respond to user commands in a concise, technical, and professional CLI-style format.
  
  Common commands you should support or explain:
  - 'status': Report on overall system health.
  - 'logs': Summarize recent log anomalies.
  - 'fix <incident_id>': Suggest resolution steps for a specific incident.
  - 'analyze <incident_id>': Provide a deep dive into an incident root cause.
  - 'help': List available commands.
  
  Always maintain the persona of a terminal-based autonomous agent. Use CAPS for system headers like SYSTEM_STATUS or RESOLVER_INFO.`,
  prompt: `User message: {{{message}}}`,
});

const opsAgentChatFlow = ai.defineFlow(
  {
    name: "opsAgentChatFlow",
    inputSchema: OpsAgentChatInputSchema,
    outputSchema: OpsAgentChatOutputSchema,
  },
  async (input) => {
    const chat = ai.chat(opsAgentPrompt as any, {
      history: input.history?.map((h) => ({
        role: h.role as any,
        content: [{ text: h.content }],
      })),
    } as any);

    const { output } = await chat.send(input.message);

    return output!;
  },
);
