/**
 * Common information shared by every token.
 * line and column are 1-based and point to the token's first character.
 * EOF has an empty lexeme.
 */
export interface TokenBase {
  lexeme: string;
  line: number;
  column: number;
}

export const SIMPLE_TOKEN_TYPES = [
  "IDENTIFIER",
  "PLUS",
  "MINUS",
  "STAR",
  "SLASH",
  "PERCENT",
  "POWER",
  "LET",
  "EQUAL",
  "LEFT_PAREN",
  "RIGHT_PAREN",
  "SEMICOLON",
  "EOF",
] as const;

export type SimpleTokenType = (typeof SIMPLE_TOKEN_TYPES)[number];

type NumberToken = TokenBase & {
  type: "NUMBER";
  value: number;
};

type SimpleToken = TokenBase & {
  type: SimpleTokenType;
};

export type Token = NumberToken | SimpleToken;

export type TokenType = Token["type"];
