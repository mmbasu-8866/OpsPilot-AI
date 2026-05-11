
import { config } from 'dotenv';
config();

import '@/ai/flows/ai-assisted-incident-report-generation.ts';
import '@/ai/flows/ai-generated-fix-recommendations.ts';
import '@/ai/flows/ai-incident-detection-and-root-cause.ts';
import '@/ai/flows/semantic-search-for-historical-incidents.ts';
import '@/ai/flows/ops-agent-chat.ts';
import '@/ai/flows/incident-briefing-tts.ts';
