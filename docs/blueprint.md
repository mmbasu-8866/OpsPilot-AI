# **App Name**: OpsPilot AI

## Core Features:

- Real-time Cloud Log Ingestion & Display: Monitors and ingests cloud/system logs into ElasticSearch in real time, displaying live streams with filtering, search, and error highlighting in the UI.
- AI-driven Incident Detection & Alerting: Utilizes Gemini AI agents to analyze ingested logs, detect anomalies, identify potential infrastructure failures, and trigger incident workflows.
- Autonomous Root Cause Analysis (AI Tool): AI agents (Root Cause Agent) analyze detected issues, correlate events, and explain root causes clearly, often leveraging tool calling and RAG.
- Automated Fix Generation & Recovery Suggestions (AI Tool): AI agents (Fix Recommendation Agent) generate commands, suggest deployment corrections, provide rollback steps, and propose infrastructure repair suggestions.
- Interactive Incident Management Dashboard: Provides a comprehensive dashboard displaying active incidents, system health, AI confidence scores, total resolved incidents, and real-time metrics with animated charts and filters.
- Comprehensive Incident Reporting (AI-Assisted): The Report Agent generates detailed incident summaries, timelines, impact analyses, and AI-generated insights, allowing export in PDF or JSON formats.
- Secure User Authentication: Implements Firebase Auth or JWT for user login, ensuring role-based access control and API protection for the enterprise application.

## Style Guidelines:

- Dark scheme with a primary vibrant cyber-blue (#6852FF) to convey digital operations and advanced AI.
- Background color is a deep, desaturated blue-grey (#151519) to provide a modern, high-contrast base for content.
- Accent color is a bright aqua (#6BF7FF) to highlight crucial information, interactive elements, and signify real-time data flows.
- Headline font: 'Space Grotesk' (sans-serif) for a modern, techy, and futuristic feel appropriate for an AI operations platform.
- Body text font: 'Inter' (sans-serif) for a clean, legible, and objective aesthetic for displaying analytical results and reports.
- Code font: 'Source Code Pro' (monospace sans-serif) for presenting live logs, command suggestions, and code snippets clearly.
- Utilize a sharp, vector-based icon set with a minimalist and futuristic 'cyber' or 'system' aesthetic, emphasizing clarity and information at a glance.
- Implement a responsive, enterprise-grade dashboard layout featuring clean, modular components with subtle glassmorphism effects to give a sophisticated and high-tech feel.
- Integrate smooth transitions and animated elements for cards, charts, and real-time metric updates using Framer Motion to enhance user engagement and indicate live data changes.