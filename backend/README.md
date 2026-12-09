---
title: Sera Backend
emoji: 🛡️
colorFrom: blue
colorTo: green
sdk: docker
app_port: 8000
pinned: false
---

# Sera Backend (FastAPI)

This backend can run as a **Hugging Face Space** using the Docker SDK.
Hugging Face reads the metadata above:
`sdk: docker` builds the `Dockerfile`, and `app_port: 8000` tells HF the app
listens on 8000 (matching the Dockerfile's `--port ${PORT:-8000}` fallback).

The same image runs anywhere a Dockerfile runs — see [`../DEPLOY.md`](../DEPLOY.md)
for deployment and configuration.

Set secrets in the Space **Settings → Variables and secrets**, not in `.env`
(which is gitignored and never pushed).
