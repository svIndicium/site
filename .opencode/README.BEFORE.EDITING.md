# Read this before editing anything here

The Indicium OpenCode marketplace installs local copies of skills, commands and
agents. They are ignored by git on purpose: every developer installs and updates
their own copy instead of committing package content to this repository.

## Layout

| Path | Owner | Git |
|---|---|---|
| `.opencode/skills/<name>/` | marketplace | ignored |
| `.opencode/commands/<name>.md` | marketplace | ignored by exact name |
| `.opencode/agents/<name>.md` | marketplace | ignored by exact name |
| `.opencode/marketplace.lock.json` | plugin (local cache) | ignored |
| `.agents/skills/<name>/` | this repository | tracked |
| `.opencode/marketplace.json` | this repository | tracked |
| `.opencode/.gitignore` | this repository (static block) | tracked |
| `.opencode/README.BEFORE.EDITING.md` | this repository | tracked |

- Managed skills live in `.opencode/skills/`. Put repository-owned skills in
  `.agents/skills/`, never in the managed tree.
- Do **not** edit installed files. A local edit only lives on your machine and
  the next `marketplace update` overwrites it.
- Fix package content in `svIndicium/agent-marketplace` and the plugin in
  `svIndicium/opencode-marketplace`. Use the `marketplace-contribute` skill or
  open a pull request.
- `.opencode/marketplace.json` lists exactly which packages this repository
  wants. Use `@latest` to follow a trusted marketplace, or pin a tag such as
  `@0.1.0`.
- Update local copies with `/marketplace-update` or the `marketplace` tool
  (`{ action: "update" }`), then restart OpenCode.
- Check drift without writing with `marketplace verify`.
