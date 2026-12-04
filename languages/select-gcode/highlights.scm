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
(endfor_keyword) @keyword

(if_keyword) @keyword
(else_keyword) @keyword
(endif_keyword) @keyword

(while_keyword) @keyword
(endwhile_keyword) @keyword

(goto_keyword) @keyword

; Labels

(label_definition) @constant
(label_reference) @constant
(label_name) @constant

; Directives

(directive_message_keyword) @keyword
(directive_call_keyword) @keyword
(directive_flush_keyword) @keyword

(directive_arguments) @string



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
(arithmetic_operator) @operator
(boolean_literal) @constant.builtin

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
