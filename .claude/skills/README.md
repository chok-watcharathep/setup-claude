# Claude Code Skills

This directory contains custom skills for the MHESI Credit Port Portal project.

## Available Skills

### `/commit` - Smart Git Commit

Stages and commits changes with a properly formatted commit message following the project's husky `commit-msg` hook.

**Usage:**

```
/commit
```

Or ask Claude naturally:

```
Commit my changes
Stage and commit the auth feature
```

**Commit message format:**

```
<Type>: <message>
```

**Allowed types:**

| Type       | When to use                                         |
| ---------- | --------------------------------------------------- |
| `Feat`     | New feature or capability added                     |
| `Fix`      | Bug fix or correction                               |
| `Refactor` | Code restructured without behavior change           |
| `Style`    | Formatting, whitespace, linting — no logic change   |
| `Docs`     | Documentation only changes                          |
| `Test`     | Adding or updating tests                            |
| `Perf`     | Performance improvement                             |
| `Chore`    | Build process, tooling, dependencies — no prod code |

**What it does:**

1. Runs `git status`, `git diff`, and `git log` to understand the changes
2. Determines the correct type and drafts a concise message
3. Stages only relevant files (warns on `.env` or sensitive files)
4. Commits using a HEREDOC to avoid shell escaping issues
5. Verifies success with `git status`

---

## How to Use Skills

Skills can be invoked in two ways:

1. **Slash command:** Type `/commit` or `/service-test` directly
2. **Natural language:** Ask Claude naturally (e.g., "commit my changes", "generate tests for this service") and it will invoke the skill automatically

## Directory Structure

Each skill must follow this structure:

```
.claude/skills/{skill-name}/
├── SKILL.md          # Required: Main instructions with YAML frontmatter
└── [supporting files] # Optional: Templates, examples, etc.
```

## Adding New Skills

1. Create a new directory: `.claude/skills/{skill-name}/`
2. Create `SKILL.md` inside with YAML frontmatter:

   ```yaml
   ---
   name: skill-name
   description: Brief description of what the skill does
   ---
   # Skill Title

   Instructions go here...
   ```

3. Add any supporting files (templates, examples)
4. Update this README with the new skill documentation

### Frontmatter Options

| Field                      | Required | Description                               |
| -------------------------- | -------- | ----------------------------------------- |
| `name`                     | No       | Display name (defaults to directory name) |
| `description`              | Yes      | When Claude should auto-invoke this skill |
| `disable-model-invocation` | No       | Set `true` to disable auto-invocation     |
| `allowed-tools`            | No       | Restrict which tools Claude can use       |
