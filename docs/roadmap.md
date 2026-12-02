# Roadmap

## v0.1

- Repository structure
- Language survey
- Corpus extraction

## v0.2

- Parser MVP

## v0.3

- Zed extension

## v1.0

- Production ready parser


## Development Workflow

For grammar changes:

1. Update grammar.js
2. Run:
   tree-sitter generate
   tree-sitter test
3. Commit changes
4. Remove:
   grammars/select_gcode
   grammars/select_gcode.wasm
5. Run:
   Developer: Rebuild Dev Extension

Note: Zed's local file:// grammar checkout follows Git commits, not the working tree.
