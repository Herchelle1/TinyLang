# TinyLang

[![CI](https://github.com/Herchelle1/TinyLang/actions/workflows/ci.yml/badge.svg)](https://github.com/Herchelle1/TinyLang/actions/workflows/ci.yml)

A small programming-language interpreter written in TypeScript, built from scratch as a hands-on way to practice core software engineering fundamentals: types, data structures, recursion, testing, debugging and Git.

> **Status: work in progress.** The project setup and tooling are complete. The tokenizer tests are written and failing, and the implementation is the current milestone. The parser and interpreter are not started yet.

## Why this project

Rather than follow a tutorial, I'm building a language interpreter to find out which fundamentals I actually understand. If a concept feels shaky, I come back to the matching milestone and re-learn it by building or debugging it.

Concepts this project exercises:

| Area              | Where it shows up                                                                |
| ----------------- | -------------------------------------------------------------------------------- |
| TypeScript        | Strict typing, unions, interfaces, discriminated unions for tokens and AST nodes |
| Data structures   | Trees (the AST), stacks, maps (environments and scope)                           |
| Recursion         | Recursive-descent parsing, recursive evaluation of the tree                      |
| OOP vs functional | Evaluator built twice (visitor pattern vs discriminated unions) and compared     |
| Testing           | Unit, integration and regression tests, written alongside each component         |
| Debugging         | Tracking errors across the tokenizer, parser and interpreter                     |
| Git and CI        | Small commits, branches, pull requests, automated checks                         |

## How it works

TinyLang follows the classic pipeline. Each stage takes the output of the one before it:

```
source text  →  tokenizer  →  parser  →  AST  →  interpreter  →  result
```

1. **Tokenizer:** turns raw text into labeled tokens.
2. **Parser:** checks the tokens follow the language's grammar and builds a tree (recursive descent).
3. **AST:** a tree where each node is one piece of the program.
4. **Interpreter:** walks the tree and computes a result, using environments for variables and scope.

Every token records where it came from, so later error messages can point to a line and column:

| Field    | Meaning                                        |
| -------- | ---------------------------------------------- |
| `type`   | The kind of token, e.g. `NUMBER`, `PLUS`       |
| `lexeme` | The exact text matched, e.g. `"2"`             |
| `value`  | The parsed value, where there is one, e.g. `2` |
| `line`   | Line number in the source                      |
| `column` | Column number in the source                    |

The language's syntax and feature list are still being designed. The first version will stay small: numbers, arithmetic, parentheses, and variables.

## Roadmap

- [x] **1. Setup:** strict TypeScript, Vitest, ESLint, Prettier, Git workflow, GitHub Actions CI
- [ ] **2. Tokenizer:** tests written first (currently failing), implementation in progress
- [ ] **3. Parser:** recursive descent, AST, grammar design
- [ ] **4. Evaluator, twice:** OOP/visitor and functional/discriminated-union versions, compared
- [ ] **5. Variables and scope:** environments and scope chains
- [ ] **6. Control flow and functions:** `if`, `while`, functions, recursion, call stack
- [ ] **7. Error handling:** syntax and runtime errors with line and column locations
- [ ] **8. CLI and REPL:** `process.argv`, `readline`, persistent state
- [ ] **9. Debugging log:** deliberately introduced bugs and how they were found
- [ ] **10. Polish:** docs, architecture diagram, examples, reflection

Optional extra after the parser works: a shunting-yard expression parser, to compare against recursive descent.

## Getting started

Requires Node.js and npm (developed on Node 24).

```bash
git clone https://github.com/Herchelle1/TinyLang.git
cd TinyLang
npm install
npm test
```

The tokenizer tests currently fail because the tokenizer isn't implemented yet. That is expected.

### Scripts

| Command                | What it does                                        |
| ---------------------- | --------------------------------------------------- |
| `npm test`             | Run the test suite once                             |
| `npm run test:watch`   | Run tests in watch mode                             |
| `npm run typecheck`    | Type-check `src` and `tests` without emitting files |
| `npm run lint`         | Lint with ESLint (typescript-eslint)                |
| `npm run format`       | Format the code with Prettier                       |
| `npm run format:check` | Check formatting without changing files             |
| `npm run build`        | Compile `src` to `dist`                             |

## Project structure

```
src/
  index.ts
  tokenizer/
    token.ts          Token types
    tokenizer.ts      Tokenizer
tests/
  tokenizer/
    tokenizer.test.ts
.github/workflows/    CI
tsconfig.json         Type-checks src and tests
tsconfig.build.json   Builds src only
```

## Engineering decisions

- **Strict TypeScript, beyond `strict`.** Also enabled: `noUncheckedIndexedAccess` (indexing can return `undefined`, which matters when a tokenizer reads characters by position), `exactOptionalPropertyTypes`, `verbatimModuleSyntax` and the `noUnused*` checks.
- **ES modules.** `"type": "module"` with `module: NodeNext`.
- **Tests live in `tests/`, outside the build.** Two tsconfigs let `tsc` type-check the tests without compiling them into `dist`.
- **Tests first.** Components get failing tests before implementation, and every fixed bug gets a regression test.
- **Tools are verified, not assumed.** The linter and test runner were each checked by breaking something on purpose and confirming they caught it.
- **TypeScript is pinned to 6.0.x** because typescript-eslint doesn't support TypeScript 7 yet. The commit message records the reason, and the pin can be lifted once support lands.
- **LF line endings everywhere**, enforced through `.gitattributes` and Prettier, so Windows and the Linux CI runner agree.
- **CI on every push and pull request:** type-check, lint, format check, tests and build.

## Workflow

All changes go through a branch and a pull request, with small commits whose messages explain why the change was made.
