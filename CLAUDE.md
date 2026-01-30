# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Boolion is an educational web app game teaching children (ages 9-12) about logic gates. The name is a portmanteau of "Boolean" and "lion" - the game features a friendly cartoon lion character as the guide.

The game walks users through basic logic gate concepts with visual guides, then prompts them with interactive puzzles to solve (e.g., predicting output given gate type and inputs).

## Technology Stack

- **Frontend:** React with TypeScript (Vite)
- **Backend:** Fastify API with TypeScript

## Development Commands

```bash
npm run dev          # Run both client and server concurrently
npm run dev:client   # Run React client only (port 5173)
npm run dev:server   # Run Fastify server only (port 5174)
npm run build        # Build both client and server
```

## Project Structure

- `client/` - React frontend (Vite)
- `server/` - Fastify API backend
- Client proxies `/api` requests to the server during development
