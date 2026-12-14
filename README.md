# dsh-plugin-pwnhustcollege

A DeepSeek Harness plugin that ships the **pwnhustcollege** skill: it starts an authorized [pwn.hust.college](https://pwn.cse.hust.edu.cn) challenge through the platform API, connects over SSH, runs reconnaissance, builds a pwntools exploit, and submits the captured flag through the API.

The skill content is maintained in [`hust-open-atom-club/pwnhustcollege_skill`](https://github.com/hust-open-atom-club/pwnhustcollege_skill) and copied into `assets/pwnhustcollege/` here.

## Install

From the DSH CLI:

```bash
dsh plugin --profile desktop add @hust-open-atom-club/dsh-plugin-pwnhustcollege
```

Or open **Plugins** in the DSH web UI, choose **Add plugin**, and install the package. Start a new session afterwards; the skill appears as `pwnhustcollege`.

## What it registers

| Item | Value |
|---|---|
| Plugin row id | `pwnhustcollege` |
| Skill name | `pwnhustcollege` |
| Resource base | `assets/pwnhustcollege/` (so `scripts/` and `references/` resolve) |

The plugin adds no tools and no configuration; it only registers the skill.

## Usage

Ask the agent for help on an authorized pwn.hust.college challenge. The skill walks through:

1. selecting the dojo/module/challenge and starting the container through the platform API;
2. reading `/challenge/DESCRIPTION.md` over SSH and running the bundled reconnaissance script;
3. confirming the exploit strategy with you before writing code;
4. submitting the flag with the numeric `challenge_id`;
5. removing the files it left in `/home/hacker` and stopping the container with `stop_challenge` (`DELETE /pwncollege_api/v1/docker`).

You need a platform API token (`https://pwn.cse.hust.edu.cn/settings#tokens`) and an SSH key uploaded to your account; the skill explains both.

## Requirements

- DeepSeek Harness with the skill registry (`>=0.2.0-0`)
- Network access to `pwn.cse.hust.edu.cn`
- Permission to work on the target challenge

## Development

```text
index.js               registers the skill on ctx.skills
cordis.patch.yml       bundle layer that inserts the plugin row
assets/pwnhustcollege  SKILL.md + scripts/ + references/ (copied from the skill repo)
locale/{en,zh}.json    Plugins-page title, description, detail document
docs/DETAIL.md         detail page rendered by Plugin Manager
icon.svg               Plugins-page icon
```

To refresh the skill content, copy `SKILL.md`, `scripts/`, and `references/` from the skill repository into `assets/pwnhustcollege/`, then open a pull request. Direct pushes to `main` are blocked by a repository ruleset; every change lands through a pull request.

## License

GPL-3.0-only. See [LICENSE](LICENSE).
