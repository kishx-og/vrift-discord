# VRift

> Experimental Discord VR presence utility by PRF.OG.

![Node.js](https://img.shields.io/badge/Node.js-22.12%2B-339933?logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)
![discord.js](https://img.shields.io/badge/discord.js-v14-5865F2?logo=discord&logoColor=white)
![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Status](https://img.shields.io/badge/status-experimental-orange)

## Overview

VRift is a lightweight Node.js Discord bot that experiments with VR device identification through the Discord Gateway. It attempts to modify outgoing IDENTIFY properties to represent a Quest 3 device and sets the bot's activity to Playing Virtual Reality.

## Features

- Discord bot authentication using discord.js v14
- Experimental Quest 3 Gateway identification
- Virtual Reality activity status
- Lightweight JavaScript implementation
- Windows batch launcher

## Requirements

- Node.js 22.12 or newer (a currently supported LTS release is recommended)
- npm
- A Discord bot application and bot token
- Windows for the optional batch launcher

## Installation

```bash
npm install
```

## Configuration

Copy `.env.example` to `.env` and replace `YOUR_BOT_TOKEN` with your authorized Discord bot token. Never upload `.env`.

Windows CMD:

```bat
copy .env.example .env
notepad .env
npm start
```

On Windows, you can also double-click `run_bot.bat`. It creates the configuration file on first launch and installs dependencies before starting the bot. Only the Guilds intent is requested; privileged message intents are not needed.

## Validation

```bash
npm run check
```

This checks JavaScript syntax, not live Gateway compatibility.

## Project structure

```text
vrift-discord/
├── bot.js          # Gateway experiment and presence logic
├── package.json    # Project dependencies
├── run_bot.bat     # Windows launcher
├── .env.example    # Token configuration template
├── README.md       # Documentation
└── .gitignore      # Local files and secrets to exclude
```

## Limitations

This project modifies undocumented Gateway identification behavior and is not an official Discord VR integration. A VR icon is not guaranteed. Compatibility depends on the Discord Gateway and the WebSocket implementation used by discord.js. Live behavior has not been verified in this review. Review Discord's applicable developer terms before use. Use only an authorized bot account, never a personal user token.

## Security

Never publish real bot tokens, API keys or local credential files. Rotate any exposed token immediately.

## License

No license has been selected yet. Public visibility alone does not grant permission to reuse the source.

## Developer

**PRF.OG** — Developer & Creator

Independent experimental project. Not affiliated with Discord or Meta.
