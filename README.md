# SVCORE AI

SVCORE AI is a document-powered AI workspace project for individuals, shops, professionals, teams and organisations.

## Product direction

Each person or organisation should be able to create its own workspace, provide information it is authorised to use, and receive answers grounded in that workspace's documents. The product must not assume that every customer belongs to one industry or organisation type.

Core product principles:
- Account-specific workspaces and strict data isolation.
- Answers grounded in the information provided by that workspace.
- Clear source references and honest uncertainty when evidence is missing or conflicting.
- Human control over consequential decisions.
- Privacy, secure storage and access control before customer document uploads.

## Current prototype status

The public UI and navigation are a product prototype. The Login page is a setup-status page; authentication is not connected. Customer document uploads and public retrieval from a shared knowledge base are intentionally paused until secure, account-specific workspaces are implemented and tested.

Do not upload confidential or personal customer information to this prototype.

## Local development

1. Install dependencies with `npm install`.
2. Start the dev server with `npm run dev`.
3. Run the production build with `npm run build`.

## Production readiness

Before enabling real accounts or document uploads, implement and test authentication, tenant/workspace ownership, server-side authorisation, private storage, database access policies, document lifecycle management, data deletion/export and cross-account isolation tests.
