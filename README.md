# Moa

> TODO: Description

**Status:** early development.

## Requirements

- **Git 2.30 or later.** This repository uses the SHA-256 object format, which older Git versions and some Git tools don't support.
- TODO: language, runtime, or other dependencies

## Getting started

```bash
git clone https://github.com/<owner>/<repo>.git
cd <repo>
```

TODO: Install and run steps

## Usage

TODO: Short example of Moa in use

## About the SHA-256 format

Git identifies objects in this repository with SHA-256 instead of the default SHA-1. In practice:

- Full commit IDs are 64 characters long, not 40.
- The format was set when the repository was created and can't be changed.
- If a Git client, editor plugin, or CI tool fails to read the repository, check that it supports SHA-256.

To check the format of your clone:

```bash
git rev-parse --show-object-format
```

This should print `sha256`.

To connect an existing local project, its repository must also use SHA-256. Start a new one with:

```bash
git init --object-format=sha256
```

## Contributing

TODO: How to report issues and propose changes

## License

TODO: License.
