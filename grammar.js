module.exports = grammar({
  name: "select_gcode",

  extras: ($) => [
    /[ \t\r\n]+/,
  ],

  rules: {
    source_file: ($) =>
      repeat(
        choice(
          // Large Select-specific structures
          $.comment_block,

          $.laser_parameter_block,
          $.shape_block,
          $.ramp_block,
          $.burst_block,

          // Statements
          $.directive_statement,
          $.assignment_statement,
          $.mcode_statement,
          $.for_statement,
          $.endfor_statement,
          $.if_statement,
          $.else_statement,
          $.endif_statement,
          $.while_statement,
          $.endwhile_statement,
          $.goto_statement,


          // Program structure
          $.main_program,
          $.subroutine_definition,
          $.subroutine_call,
          $.label_definition,

          // Generic macros
          $.macro_statement,

          // Atomic constructs
          $.gcode,
          $.coordinate,
          $.feedrate,
          $.parameter,
          $.variable,

          // Comments
          $.line_comment        )
      ),

    main_program: ($) =>
      "%MAIN",

    definition_keyword: ($) =>
      "%L",

    subroutine_definition: ($) =>
      seq(
        $.definition_keyword,
        field("name", $.identifier)
      ),

    call_keyword: ($) =>
      "LL",

    subroutine_call: ($) =>
      seq(
        $.call_keyword,
        field("name", $.identifier)
      ),

    for_keyword: ($) =>
      "$FOR",

    endfor_keyword: ($) =>
      "$ENDFOR",

    for_value: ($) =>
      choice(
        $.parameter,
        $.number
      ),

    for_statement: ($) =>
      seq(
        $.for_keyword,
        $.parameter,
        "=",
        $.for_value,
        ",",
        $.for_value,
        ",",
        $.for_value
      ),

    endfor_statement: ($) =>
      $.endfor_keyword,

    if_keyword: ($) =>
      "$IF",

    else_keyword: ($) =>
      "$ELSE",

    endif_keyword: ($) =>
      "$ENDIF",

    if_statement: ($) =>
      seq(
        $.if_keyword,
        $.comparison_expression
      ),

    else_statement: ($) =>
      $.else_keyword,

    endif_statement: ($) =>
      $.endif_keyword,

    while_keyword: ($) =>
      "$WHILE",

    endwhile_keyword: ($) =>
      "$ENDWHILE",

    while_statement: ($) =>
      seq(
        $.while_keyword,
        $.comparison_expression
      ),

    endwhile_statement: ($) =>
      $.endwhile_keyword,


    gcode: ($) =>
      token(/G\d+/),

    mcode: ($) =>
      token(/M\d+/),

    assignment: ($) =>
      seq(
        choice(
          $.parameter,
          $.variable
        ),
        "=",
        choice(
          $.number,
          $.variable,
          $.parameter,
          $.boolean_literal,
          $.arithmetic_expression
        )
      ),

    parameter: ($) =>
      token(/P\d+/),


    arithmetic_expression: ($) =>
      seq(
        choice(
          $.parameter,
          $.variable,
          $.number
        ),
        $.arithmetic_operator,
        choice(
          $.parameter,
          $.variable,
          $.number
        )
      ),

    variable: ($) =>
      token(
        /V(\.[A-Z0-9_]+)+(\[\d+\])?/
      ),

    axis: ($) =>
      choice(
        "X",
        "Y",
        "Z",
        "I",
        "J",
        "K",
        "A",
        "B",
        "C"
      ),

    coordinate: ($) =>
      seq(
        $.axis,
        choice(
          $.number,
          $.parameter
        )
      ),

    feedrate_keyword: ($) =>
      "F",

    feedrate: ($) =>
      seq(
        $.feedrate_keyword,
        $.number
      ),

    macro_statement: ($) =>
      $.laser_macro,

    assignment_statement: ($) =>
      $.assignment,

    mcode_statement: ($) =>
      $.mcode,

    laser_macro: ($) =>
      seq(
        $.string_literal,
        optional($.number)
      ),

    string_literal: ($) =>
      token(
        seq(
          '"',
          /[^"]+/,
          '"'
        )
      ),

    identifier: ($) =>
      /[A-Za-z_][A-Za-z0-9_]*/,

    number: ($) =>
      token(
        /-?\d+(\.\d+)?/
      ),

    directive_message_keyword: ($) =>
      "#MSG",

    directive_call_keyword: ($) =>
      "#CALL",

    directive_flush_keyword: ($) =>
      "#FLUSH",

    directive_arguments: ($) =>
      token(
        /[^;\r\n]+/
      ),


    directive_statement: ($) =>
      choice(
        $.message_directive,
        $.call_directive,
        $.flush_directive
      ),

    message_directive: ($) =>
      seq(
        $.directive_message_keyword,
        optional(
          seq(
            /[ \t]+/,
            $.directive_arguments
          )
        )
      ),

    call_directive: ($) =>
      seq(
        $.directive_call_keyword,
        optional(
          seq(
            /[ \t]+/,
            $.directive_arguments
          )
        )
      ),

    flush_directive: ($) =>
      seq(
        $.directive_flush_keyword,
        optional(
          seq(
            /[ \t]+/,
            optional(
              $.directive_arguments)
          )
        )
      ),


    laser_parameter_block: ($) =>
      seq(
        $.laserpara_begin,
        repeat1($.assignment_statement),
        $.laserpara_end
      ),

    laserpara_begin: ($) =>
      '"LASERPARA_BEGIN"',

    laserpara_end: ($) =>
      '"LASERPARA_END"',

    shape_block: ($) =>
      seq(
        $.shape_begin,
        repeat1($.assignment_statement),
        $.shape_end
      ),

    shape_begin: ($) =>
      '"SHAPE_BEGIN"',

    shape_end: ($) =>
      '"SHAPE_END"',

    ramp_block: ($) =>
      seq(
        $.ramp_begin,
        repeat1($.assignment_statement),
        $.ramp_end
      ),

    ramp_begin: ($) =>
      '"RAMP_BEGIN"',

    ramp_end: ($) =>
      '"RAMP_END"',

    burst_block: ($) =>
      seq(
        $.burst_begin,
        repeat1($.assignment_statement),
        $.burst_end
      ),

    burst_begin: ($) =>
      '"BURST_BEGIN"',

    burst_end: ($) =>
      '"BURST_END"',


    comparison_expression: ($) =>
      seq(
        choice(
          $.parameter,
          $.variable,
          $.number,
          $.boolean_literal,
          $.arithmetic_expression
        ),
        $.comparison_operator,
        choice(
          $.parameter,
          $.variable,
          $.number,
          $.boolean_literal,
          $.arithmetic_expression
        )
      ),




    comparison_operator: ($) =>
      choice(
        "==",
        "!=",
        ">",
        "<",
        ">=",
        "<="
      ),

    arithmetic_operator: ($) =>
      choice(
        "+",
        "-",
        "*",
        "/"
      ),

    label_definition: ($) =>
      seq(
        "[",
        $.label_name,
        "]"
      ),

    label_name: ($) =>
      token(
        /[^\]\r\n]+/
      ),

    label_reference: ($) =>
      seq(
        "[",
        $.label_name,
        "]"
      ),

    goto_keyword: ($) =>
      "$GOTO",

    goto_statement: ($) =>
      seq(
        $.goto_keyword,
        $.label_reference
      ),

    comment_block: ($) =>
      token(
        /#COMMENT BEGIN[\s\S]*?#COMMENT END/
      ),

    boolean_literal: ($) =>
      token(
        prec(
          10,
          choice(
            "TRUE",
            "true",
            "FALSE",
            "false"
          )
        )
      ),

    line_comment: ($) =>
      token(
        seq(
          ";",
          /.*/
        )
      )
  }
});
