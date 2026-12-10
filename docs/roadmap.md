# AST v0.3 Roadmap

## Overview

AST v0.3 focuses on replacing monolithic tokens with structured syntax nodes that enable accurate highlighting, future semantic analysis, navigation and tooling support in Zed.

## Current Status

- 40 / 40 tests passing
- Zed highlighting validated
- Structured control-flow implemented
- Structured directives implemented
- Local development workflow validated

---

# Phase 1 - Structured Core Tokens

## Completed

- [x] Structured Coordinates
- [x] Structured Feedrates
- [x] Structured Subroutine Definitions
- [x] Structured Subroutine Calls
- [x] Structured FOR Statements

## Introduced Nodes

### Coordinates

```text
coordinate
├── axis
└── number
```

### Feedrates

```text
feedrate
├── feedrate_keyword
└── number
```

### Subroutines

```text
subroutine_definition
├── definition_keyword
└── identifier

subroutine_call
├── call_keyword
└── identifier
```

### FOR Loops

```text
for_statement
├── for_keyword
├── parameter
├── number
├── number
└── number

endfor_statement
└── endfor_keyword
```

---

# Phase 2 - Structured Control Flow and Directives

## Completed

- [x] Structured Directives
- [x] Inline Comments After Directives
- [x] Structured GOTO Statements
- [x] Structured IF Statements
- [x] Structured WHILE Statements
- [x] Extended Comparison Expressions
- [x] Highlighting Cleanup

---

## Directives

### Before

```Select GCode
#CALL AX[A,5,0]
```

```text
(call_directive)
```

### After

```text
(call_directive
├── directive_call_keyword
└── directive_arguments)
```

### Introduced Nodes

```text
directive_message_keyword
directive_call_keyword
directive_flush_keyword

directive_arguments
```

---

## Inline Comments

Supported:

```Select GCode
#MSG TEST ;Comment
#CALL AX[A,5,0] ;Move axis
#FLUSH ;Flush buffers
```

Comments are now parsed independently from directives.

---

## GOTO Statements

### Before

```text
(goto_statement
  (label_reference))
```

### After

```text
(goto_statement
  (goto_keyword)
  (label_reference))
```

### Introduced Node

```text
goto_keyword
```

---

## IF Statements

### Before

```text
(if_statement
  (comparison_expression))
```

### After

```text
(if_statement
  (if_keyword)
  (comparison_expression))
```

```text
(else_statement
  (else_keyword))
```

```text
(endif_statement
  (endif_keyword))
```

### Introduced Nodes

```text
if_keyword
else_keyword
endif_keyword
```

---

## WHILE Statements

### Before

```text
(while_statement)
```

### After

```text
(while_statement
  (while_keyword)
  (comparison_expression))
```

```text
(endwhile_statement
  (endwhile_keyword))
```

### Introduced Nodes

```text
while_keyword
endwhile_keyword
```

---

## Comparison Expressions

### Supported Combinations

```text
variable ↔ number
variable ↔ parameter

parameter ↔ number
parameter ↔ parameter
parameter ↔ variable
```

### Examples

```Select GCode
$IF V.E.VALUE == 0
$IF V.E.VALUE == P1
$IF P1 == P2
$WHILE P1 <= P8
```

---

# Highlighting Status

## Structured Keywords

### Program Structure

```text
definition_keyword
call_keyword
```

### Control Flow

```text
for_keyword
endfor_keyword

if_keyword
else_keyword
endif_keyword

while_keyword
endwhile_keyword

goto_keyword
```

### Directives

```text
directive_message_keyword
directive_call_keyword
directive_flush_keyword
```

### Motion

```text
axis
feedrate_keyword
```

---

# Known Limitations

## FLUSH trailing whitespace

Example:

```Select GCode
#FLUSH    
#MSG TEST
```

Trailing whitespace after `#FLUSH` without arguments or comments may cause the following directive to be parsed as directive arguments.

Workarounds:

```Select GCode
#FLUSH
#MSG TEST
```

or

```Select GCode
#FLUSH ;Comment
#MSG TEST
```

Priority: Low.

---

# Development Workflow

For grammar changes:

```powershell
tree-sitter generate
tree-sitter test
```

Expected:

```text
40 / 40 PASS
```

Then:

```powershell
git add .
git commit -m "<message>"
git push origin main
```

Clear grammar cache before rebuilding:

```powershell
Remove-Item .\grammars\select_gcode -Recurse -Force
Remove-Item .\grammars\select_gcode.wasm -Force
```

Then:

```text
Developer: Rebuild Dev Extension
```

### Important

When building through the local `file://` repository workflow, Zed may incorrectly reuse the existing WASM/parser cache. Clearing the cache before rebuilding ensures newly introduced syntax nodes are recognized.

---

# Phase 3 - Real World Validation

## Production Program Review

- [ ] Review production Select programs
- [ ] Identify unsupported constructs
- [ ] Validate highlighting against production code
- [ ] Identify parser ambiguities

---

# Phase 4 - Future Improvements

## Expressions

Investigate support for:

```Select GCode
P1 + 1
P1 - P2
P1 * P2
P1 / 10
```

Examples:

```Select GCode
$IF P1 + 1 > P2
$WHILE P1 * P2 < 100
```

## Structured Directive Arguments

Current:

```text
directive_arguments
```

Potential future structure:

```text
call_directive
├── directive_call_keyword
├── macro_name
└── argument_list
```

---

# Summary

```text
AST v0.3 Phase 1   COMPLETE
AST v0.3 Phase 2   COMPLETE

Tests             40 / 40 PASS
Zed Validation    PASS
Highlighting      PASS
```
## Phase 3 - Expressions

### Arithmetic Expressions

Examples:

$IF P1+1 > P2
$IF P1*P2 < 100
$WHILE (P1+3) <= P8

Status:
- [ ] Not yet implemented


## Directive Simplification

Current:

directive_statement
├── call_directive
├── message_directive
└── flush_directive

Candidate:

directive_statement
├── directive_keyword
├── directive_arguments
└── line_comment (optional)

Motivation:

- simpler grammar
- easier addition of new directives
- closer alignment with project goals (file readability)
