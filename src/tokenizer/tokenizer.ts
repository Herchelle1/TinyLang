import type { Token } from "./token.js";

export function tokenize(source: string): Token[] {
  const tokens: Token[] = [];

  let index = 0;
  let line = 1;
  let column = 1;

  // Consume the current character and update position.
  function advance(): string {
    const char = source[index]!;

    if (char === "\r") {
      index++;
      // Treat Windows CRLF as a single newline.
      if (source[index] === "\n") {
        index++;
      }
      line++;
      column = 1;
      return "\n";
    }

    index++;

    if (char === "\n") {
      line++;
      column = 1;
    } else {
      column++;
    }
    return char;
  }

  function isDigit(char: string): boolean {
    return char >= "0" && char <= "9";
  }

  function isIdentifierStart(char: string): boolean {
    return /[a-zA-Z_]/.test(char);
  }

  function isIdentifierPart(char: string): boolean {
    return /[a-zA-Z0-9_]/.test(char);
  }

  while (index < source.length) {
    const char = source[index]!;

    // Skip whitespace.
    if (char === " " || char === "\t") {
      advance();
      continue;
    }

    // Skip newlines.
    if (char === "\n" || char === "\r") {
      advance();
      continue;
    }

    // Capture the starting position of the token.
    const startLine = line;
    const startColumn = column;
    const startIndex = index;

    // Recognize numbers.
    if (isDigit(char)) {
      while (index < source.length && isDigit(source[index]!)) {
        advance();
      }

      const lexeme = source.slice(startIndex, index);

      tokens.push({
        type: "NUMBER",
        lexeme,
        value: Number(lexeme),
        line: startLine,
        column: startColumn,
      });

      continue;
    }

    // Recognize identifiers and the "let" keyword.
    if (isIdentifierStart(char)) {
      while (
        index < source.length &&
        isIdentifierPart(source[index]!)
      ) {
        advance();
      }

      const lexeme = source.slice(startIndex, index);

      if (lexeme === "let") {
        tokens.push({
          type: "LET",
          lexeme,
          line: startLine,
          column: startColumn,
        });
      } else {
        tokens.push({
          type: "IDENTIFIER",
          lexeme,
          line: startLine,
          column: startColumn,
        });
      }

      continue;
    }

    // Recognize operators and punctuation.
    switch (char) {
      case "+":
        advance();
        tokens.push({
          type: "PLUS",
          lexeme: "+",
          line: startLine,
          column: startColumn,
        });
        break;

      case "-":
        advance();
        tokens.push({
          type: "MINUS",
          lexeme: "-",
          line: startLine,
          column: startColumn,
        });
        break;

      case "*":
        advance();

        if (source[index] === "*") {
          advance();
          tokens.push({
            type: "POWER",
            lexeme: "**",
            line: startLine,
            column: startColumn,
          });
        } else {
          tokens.push({
            type: "STAR",
            lexeme: "*",
            line: startLine,
            column: startColumn,
          });
        }
        break;

      case "/":
        advance();
        tokens.push({
          type: "SLASH",
          lexeme: "/",
          line: startLine,
          column: startColumn,
        });
        break;

      case "%":
        advance();
        tokens.push({
          type: "PERCENT",
          lexeme: "%",
          line: startLine,
          column: startColumn,
        });
        break;

      case "=":
        advance();
        tokens.push({
          type: "EQUAL",
          lexeme: "=",
          line: startLine,
          column: startColumn,
        });
        break;

      case "(":
        advance();
        tokens.push({
          type: "LEFT_PAREN",
          lexeme: "(",
          line: startLine,
          column: startColumn,
        });
        break;

      case ")":
        advance();
        tokens.push({
          type: "RIGHT_PAREN",
          lexeme: ")",
          line: startLine,
          column: startColumn,
        });
        break;

      case ";":
        advance();
        tokens.push({
          type: "SEMICOLON",
          lexeme: ";",
          line: startLine,
          column: startColumn,
        });
        break;

      default:
        throw new Error(
          `Unexpected character '${char}' at line ${line}, column ${column}`,
        );
    }
  }

  // Append EOF at the final source position.
  tokens.push({
    type: "EOF",
    lexeme: "",
    line,
    column,
  });

  return tokens;
}
