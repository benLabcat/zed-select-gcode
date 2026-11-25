; Program structure

(main_program) @keyword

(definition_keyword) @keyword

(subroutine_definition
  name: (identifier) @function)

(call_keyword) @keyword

(subroutine_call
  name: (identifier) @function)

; Flow control
(for_keyword) @keyword
(for_statement) @keyword
(endfor_keyword) @keyword

(if_statement) @keyword
(else_statement) @keyword
(endif_statement) @keyword

(while_statement) @keyword
(endwhile_statement) @keyword

(goto_statement) @keyword

; Labels

(label_definition) @constant
(label_reference) @constant
(label_name) @constant

; Directives

(directive_statement) @function

(message_directive) @function
(call_directive) @function
(flush_directive) @function

; Motion and machine codes

(gcode) @keyword
(mcode) @keyword

(axis) @keyword

(coordinate) @property

(feedrate_keyword) @keyword
(feedrate) @number

; Variables and values

(variable) @variable
(parameter) @variable

(number) @number

(assignment) @operator
(comparison_operator) @operator

; Process blocks

(laser_parameter_block) @keyword
(shape_block) @keyword
(ramp_block) @keyword
(burst_block) @keyword

(laserpara_begin) @keyword
(laserpara_end) @keyword

(shape_begin) @keyword
(shape_end) @keyword

(ramp_begin) @keyword
(ramp_end) @keyword

(burst_begin) @keyword
(burst_end) @keyword

; Strings

(laser_macro) @string
(string_literal) @string

; Comments

(line_comment) @comment
(comment_block) @comment
