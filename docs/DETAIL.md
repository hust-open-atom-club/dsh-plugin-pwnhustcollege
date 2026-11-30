# pwn.hust.college skill

Registers the `pwnhustcollege` skill, which automates authorized binary-exploitation challenges on pwn.hust.college.

## What it does

- **Phase 0 — start a challenge.** Discovers dojos and modules, filters already-solved challenges, starts the container through the platform REST API, and waits until SSH accepts connections.
- **Phase 1 — connect and recon.** Reads `/challenge/DESCRIPTION.md`, resolves the verification program path, and runs the bundled reconnaissance script (`scripts/recon.sh`).
- **Phase 2 — analyze.** Classifies the vulnerability against `references/pwn-patterns.md` and pauses for confirmation before writing an exploit.
- **Phase 3 — exploit.** Generates a pwntools script from `scripts/exploit_template.py` and runs it inside the container.
- **Phase 4 — submit.** Submits the flag with the numeric `challenge_id` through the platform API.

## Requirements

- A platform API token from `https://pwn.cse.hust.edu.cn/settings#tokens`, kept in a shell variable.
- An SSH public key uploaded to the account (the platform stores one key per account).
- Authorization to work on the target challenge.

## Limitations

- The platform keeps one container per account: starting a challenge replaces the running one. `/home/hacker` persists across challenges.
- There is no API to stop a container; it is replaced by the next start or expires on its own.
- The skill only targets pwn.hust.college; it does not analyze arbitrary binaries you point it at.
