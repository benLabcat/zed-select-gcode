# Select Language Survey

Documenting the observed syntax and language constructs found in real-world Bystronic / Coherent Select GCode programs.

---

# Program Structure

## Main Program

Entry point of the program.

```Select GCode
%MAIN
```

---

## Local Subroutine Definition

Defines a local callable subroutine.

```Select GCode
%L EQUIPNO

%L CHAR_0

%L KREISE
```

---

## Local Subroutine Call

Calls a locally defined subroutine.

```Select GCode
LL EQUIPNO

LL CHAR_0

LL KREISE
```

---

## Program End

Ends the main program.

```Select GCode
M30
```

---

## Subroutine End

Ends a local subroutine.

```Select GCode
M29
```

---

# Comments

## Line Comment

Everything after a semicolon until end-of-line.

```Select GCode
;Rapid traverse

;Linear interpolation

;Call local subroutine
```

---

## Block Comment

Multi-line comment section.

```Select GCode
#COMMENT BEGIN

Text...

#COMMENT END
```

Observed example:

```Select GCode
#COMMENT BEGIN
File: CNC Test Fiber KW_NO_RCU.nc
Project: P:\Entwicklung_Projekte\Serie\CNC_Testprogramme
Created Date: 2024-08-14 13:46:36
Author: Ruben Montoliu
#COMMENT END
```

---

# Directives

## Message Directive

Displays information to the operator.

```Select GCode
#MSG SYN PLC ["Set start position to the upper left corner"]
```

---

# Parameters

General-purpose program variables.

## Parameter References

```Select GCode
P1

P2

P100
```

Pattern:

```regex
P\d+
```

---

## Parameter Assignments

```Select GCode
P1 = V.A.ACT_POS.X

P2 = V.A.ACT_POS.Y

P3 = 0 - V.A.ACT_POS.X
```

---

# Variables

## Machine State Variables

Observed examples:

```Select GCode
V.A.ACT_POS.X

V.A.ACT_POS.Y
```

Pattern:

```text
V.A.*
```

---

## Process Variables

Observed examples:

```Select GCode
V.E.PWR_VOLTAGE

V.E.PULSEWIDTH

V.E.FOCUS

V.E.PULSEFREQUENCY

V.E.DOTDISTANCE

V.E.SYNCMODE

V.E.IPMMODE

V.E.MICROWELD

V.E.CWMODE
```

Pattern:

```text
V.E.*
```

---

## Array Variables

Observed examples:

```Select GCode
V.E.SHAPE_T[0]

V.E.SHAPE_A[0]

V.E.SHAPE_T[5]

V.E.SHAPE_A[5]
```

Pattern:

```text
VariableName[Index]
```

---

# Assignments

## Simple Assignment

```Select GCode
P1 = V.A.ACT_POS.X

V.E.FOCUS = 0.45

V.E.CWMODE = 0
```

---

## Expression Assignment

```Select GCode
P3 = 0 - V.A.ACT_POS.X

P4 = 0 - V.A.ACT_POS.Y
```

---

# Motion Commands

## Rapid Movement

```Select GCode
G00 X0 Y0

G00 X160 Y7 Z200 F8000
```

---

## Linear Interpolation

```Select GCode
G01 X100 Y50

G01 X-100 Y100 F4200
```

---

## Circular Interpolation

```Select GCode
G02 X0 Y0 I4 J0 F4200
```

---

## Plane Selection

```Select GCode
G17
```

---

## Absolute Positioning

```Select GCode
G90
```

---

## Incremental Positioning

```Select GCode
G91
```

---

## Coordinate Offset

```Select GCode
G92 XP1

G92 YP2

G92 X0

G92 Y0
```

---

## Polynomial Contouring

Enable:

```Select GCode
G261
```

Disable:

```Select GCode
G260
```

---

# M Commands

Observed examples:

```Select GCode
M29

M30
```

---

# Coordinate Addresses

## Linear Axes

```Select GCode
X100

Y50

Z10
```

---

## Arc Centres

```Select GCode
I4

J0

K2
```

---

## Rotary Axes

Observed from inherited syntax definition.

```Select GCode
A

B

C
```

No reference usage found yet in the sample file.

---

## Feed Rate

```Select GCode
F4200

F8000

F9500
```

---

# Motion Block Structure

Observed examples.

## Linear Motion

```Select GCode
G01 X100 Y50 F4200
```

Contains:

- G-Code
- Coordinates
- Feed rate

---

## Arc Motion

```Select GCode
G17 G02 X0 Y0 I4 J0 F4200
```

Contains:

- Plane selection
- Arc interpolation
- End coordinates
- Arc centre coordinates
- Feed rate

---

# Laser Macros

## Laser Control

Enable laser:

```Select GCode
"LASERON"
```

Disable laser:

```Select GCode
"LASEROFF"
```

---

## Gas Control

Enable gas:

```Select GCode
"GASON"500
```

Disable gas:

```Select GCode
"GASOFF"500
```

Observed syntax:

```Select GCode
"MacroName"500
```

Macro followed by numeric parameter.

---

## Manual Mode

```Select GCode
"MANUAL"
```

---

## Ramp Control

```Select GCode
"RAMPON"

"RAMPOFF"
```

---

# Process Blocks

## Laser Parameter Block

```Select GCode
"LASERPARA_BEGIN"

...

"LASERPARA_END"
```

Observed variables:

```Select GCode
V.E.PWR_VOLTAGE

V.E.PULSEWIDTH

V.E.FOCUS

V.E.PULSEFREQUENCY

V.E.DOTDISTANCE

V.E.SYNCMODE

V.E.IPMMODE

V.E.MICROWELD

V.E.CWMODE
```

---

## Shape Definition Block

```Select GCode
"SHAPE_BEGIN"

...

"SHAPE_END"
```

Observed variables:

```Select GCode
V.E.SHAPE_T[0]

V.E.SHAPE_A[0]
```

---

## Ramp Definition Block

```Select GCode
"RAMP_BEGIN"

...

"RAMP_END"
```

Observed variables:

```Select GCode


# Statement Categories

Implemented

- directive_statement
- assignment_statement
- macro_statement
- mcode_statement
- for_statement
- subroutine_definition
- subroutine_call

Planned

- motion_statement
- laser_parameter_block
- shape_block
- ramp_block
- burst_block
