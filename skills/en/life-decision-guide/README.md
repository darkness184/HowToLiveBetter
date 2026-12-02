# Life-decision guide skill

This skill helps an AI assistant answer practical life questions using *The High-Value Life Guide*: Should I do it? Is it worth it? Which option should I choose? What should I do first in an emergency? What benefits can I claim? Is this legal?

It does one thing: **find the relevant entries in the book first, then answer using the book’s cost-benefit method**. Cite each entry by section and item number. If an entry cannot be found, say so; do not make up figures from memory.

The rules are all in [SKILL.md](SKILL.md). Claude Code and Codex use the same file, so there is only one copy to maintain.

## Install in Claude Code

When you open this repository in Claude Code, `.claude/skills/life-decision-guide/` loads the English instructions. To use the skill from any directory, copy the instructions to your personal skill directory:

```bash
mkdir -p ~/.claude/skills/life-decision-guide && curl -fsSL -o ~/.claude/skills/life-decision-guide/SKILL.md "https://raw.githubusercontent.com/darkness184/HowToLiveBetter/main/skills/en/life-decision-guide/SKILL.md"
```

Then ask a question such as “Is a two-hour daily commute worth it?” or “A friend wants me to guarantee their loan. Should I sign?” The skill will look up the book before answering. You can also invoke it explicitly by saying “Answer using life-decision-guide.”

## Install in Codex

The repository’s root `AGENTS.md` points to the same English skill. To use it from any directory, copy the instructions to your personal Codex skill directory, `~/.agents/skills`:

```bash
mkdir -p ~/.agents/skills/life-decision-guide && curl -fsSL -o ~/.agents/skills/life-decision-guide/SKILL.md "https://raw.githubusercontent.com/darkness184/HowToLiveBetter/main/skills/en/life-decision-guide/SKILL.md"
```

After that, questions will trigger the skill automatically based on its description. You can also invoke it explicitly with `$life-decision-guide`. Use `$`, not `/`: newer Codex versions report `Unrecognized command` for `/life-decision-guide`. Restart Codex if the skill does not appear.

Older Codex versions do not support skills. For those versions, place the file at `~/.codex/prompts/life-decision-guide.md` and invoke it with `/life-decision-guide`. Codex has deprecated this approach ([openai/codex#10848](https://github.com/openai/codex/issues/10848)); use the skill installation above with newer versions.

## Where the book comes from

If this repository is available locally, read the English book under `book/en/`. Otherwise, fetch the repository:

```bash
git clone --depth 1 https://github.com/darkness184/HowToLiveBetter.git "${TMPDIR:-/tmp}/hltb"
```

If the repository cannot be fetched, say so; do not substitute your memory for the book.

## Notes for maintainers

`SKILL.md` does not duplicate lists or figures that change when the book changes. Read the chapter list from the [English edition](../../../docs/en/README.md), and read the value-for-money algorithm from `COST_W` and `e.ratio` in `index.html`.
