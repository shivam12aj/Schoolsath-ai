# SVCORE AI

A mobile-first, bilingual document-powered AI assistant prototype built with React, Vite and a Vercel serverless API.

## Current scope
- English / Hindi interface
- Responsive chat-style parent helpdesk
- Quick-question prompts
- Vercel serverless endpoint at `/api/chat`
- Fail-closed behavior: document-specific facts are not invented

## Run locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
Import this GitHub repository in Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

The `api/chat.ts` file is a Vercel Function. No AI provider key is needed for the current safe placeholder behavior.

## Before a live production launch
1. Obtain written permission to pilot the assistant and use the third-party name or branding.
2. Collect and verify approved information: admissions, fee schedule, timings, classes, transport, documents, contact and escalation procedure.
3. Add a reviewed knowledge base and configure an AI provider server-side. Never expose provider keys in browser code.
4. Add secure enquiry storage, consent/privacy notice, retention rules and staff handoff.
5. Test Hindi/English answers against an approved question set before sharing with users.

## Important
This is an independent prototype, not an official channel of any third party. Do not publish it as school-authorized until permission is obtained.