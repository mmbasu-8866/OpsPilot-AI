"use server";
/**
 * @fileOverview A Genkit flow that generates a voice briefing for an incident using Gemini TTS.
 *
 * - generateIncidentBriefing - Converts incident summary text into audio.
 * - IncidentBriefingInput - Input schema for the text content.
 * - IncidentBriefingOutput - Output schema containing the data URI of the audio.
 */

import { ai } from "@/ai/genkit";
import { z } from "genkit";
import { googleAI } from "@genkit-ai/google-genai";
import wav from "wav";

const IncidentBriefingInputSchema = z.object({
  text: z.string().describe("The summary text to convert to speech."),
});
export type IncidentBriefingInput = z.infer<typeof IncidentBriefingInputSchema>;

const IncidentBriefingOutputSchema = z.object({
  audioDataUri: z
    .string()
    .describe("The generated audio briefing as a data URI."),
});
export type IncidentBriefingOutput = z.infer<
  typeof IncidentBriefingOutputSchema
>;

export async function generateIncidentBriefing(
  input: IncidentBriefingInput,
): Promise<IncidentBriefingOutput> {
  return incidentBriefingFlow(input);
}

const incidentBriefingFlow = ai.defineFlow(
  {
    name: "incidentBriefingFlow",
    inputSchema: IncidentBriefingInputSchema,
    outputSchema: IncidentBriefingOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: googleAI.model("gemini-2.5-flash-preview-tts"),
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: "Algenib" },
          },
        },
      },
      prompt: `Please provide a professional SRE briefing based on this incident summary: ${input.text}`,
    });

    if (!media) {
      throw new Error("No media returned from Gemini TTS");
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(",") + 1),
      "base64",
    );

    const wavBase64 = await toWav(audioBuffer);

    return {
      audioDataUri: "data:audio/wav;base64," + wavBase64,
    };
  },
);

async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on("error", reject);
    writer.on("data", function (d) {
      bufs.push(d);
    });
    writer.on("end", function () {
      resolve(Buffer.concat(bufs).toString("base64"));
    });

    writer.write(pcmData);
    writer.end();
  });
}
