# The application to come

A proposal; nothing of it is built. It is one small service at one address, so that an agent without a checkout, and a person without a terminal, can use mochi.

## What it holds

| Part         | Where it comes from                                                     | At               |
| ------------ | ----------------------------------------------------------------------- | ---------------- |
| The preview  | `mise run build`, static files                                          | `/`              |
| The registry | One JSON file for each item, built from `registry.json` and the sources | `/r/<item>.json` |
| The skill    | `skill/` as it is                                                       | `/skill/…`       |
| The tools    | An MCP endpoint over HTTP                                               | `/mcp`           |

Everything is worked out from the repository when it is built. There is no database and nothing is stored, so a deploy is a new build of `main`, and going back is the build before it.

## The tools

| Tool      | Takes                               | Returns                                                                                                  |
| --------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `find`    | A need in words, or a name          | Up to five parts with purpose, what they are not for, and one sample                                     |
| `install` | Names of parts, the languages shown | The exact command, the first set-up if it is missing, the font commands, the props of these parts        |
| `change`  | A part and what is to be different  | The right step (token, class, prop, own copy) with the tokens concerned, and how to take a later version |
| `review`  | Files as text, or a diff            | The findings of `scripts/review.ts` as data, and the list the calling agent works through itself         |

- `find`, `install` and `change` read the catalogue that `tooling/skill.ts` already makes. `review` runs the program of the skill. No tool calls a language model: the caller is one, so the service costs next to nothing and gives the same answer twice.
- Four tools, no more. An agent chooses well among few.
- `review` keeps nothing: no code in logs, a limit of 1 MB for each call, and it only reads text, never runs it.

## Who may call it

The repository is private, and the registry hands out its source. So everything but a health check asks for a key.

- **Agents and the shadcn CLI**: a key for each project in the `Authorization` header. The CLI takes headers for a registry from `components.json`, with the key in an environment variable. A key can be withdrawn alone.
- **People**: the preview behind a sign-in with GitHub, for accounts that can read the repository.
- If mochi becomes public one day, reading becomes open and only `review` keeps a limit.

## Where it could run

| Place                                | For                                                                                            | Against                                                                  |
| ------------------------------------ | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| **Cloudflare Workers** (proposed)    | Static files and the small endpoint in one, nothing to look after, likely within the free plan | A build step for Workers; the program must stay free of Node in its core |
| A container with Bun on a small host | The code as it is                                                                              | A machine to keep and pay for                                            |
| Only inside the private network      | No keys                                                                                        | Agents in the cloud cannot reach it                                      |

## The order

1. The registry and the skill files with keys. This alone ends the need for `gh` in every project.
2. The MCP endpoint with `find` and `install`, then `change` and `review`.
3. The preview with its sign-in.

## For the owner to decide

1. Is Cloudflare the right place, and under which address?
2. Keys for each project, or for each person?
3. May the preview be public while the source stays private?
