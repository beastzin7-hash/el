# ZyroX Discord Bot

A feature-rich Discord bot (ZyroX / CodeX) with anti-nuke, moderation, automod, games, leveling, music, AI, giveaways, and much more.

## Run & Operate

- **Workflow:** `ZyroX Discord Bot` — runs `cd bot && python CodeX.py`
- Required secret: `TOKEN` — Discord bot token (set as Replit Secret)
- Optional secrets: `GOOGLE_API_KEY` (Gemini AI), `GROQ_API_KEY` (Groq AI)

## Stack

- Python 3.11 + discord.py 2.x
- SQLite via aiosqlite (local DB files: `bot/db/`)
- MongoDB via motor/pymongo (optional, for some features)
- Flask keep-alive server (disabled on Replit — not needed)
- Wavelink for music (requires external Lavalink server)

## Where things live

- `bot/CodeX.py` — entry point
- `bot/core/zyrox.py` — bot class (`zyrox(commands.AutoShardedBot)`)
- `bot/cogs/` — all command and event cogs
- `bot/config.yml` — bot configuration (prefix, AI model, presences, etc.)
- `bot/utils/config.py` — reads `TOKEN` and other constants from env

## Gotchas

- Music commands require an external Lavalink server — the default node (`lava-v4.ajieblogs.eu.org`) may be unreliable; this is non-fatal.
- The Flask keep-alive (`keep_alive()`) is commented out — Replit workflows keep the process alive without it.
- `sync_commands` / `sync_commands_debug` kwargs were removed from the bot constructor (not valid in discord.py 2.x).

## User preferences

_Populate as you build._
