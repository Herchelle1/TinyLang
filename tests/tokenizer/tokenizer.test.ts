import { describe, expect, it } from "vitest";
import { tokenize } from "../../src/tokenizer/tokenizer.js";

describe("tokenize", () => {
  it("tokenizes a simple expression", () => {
    expect(tokenize("2 + 3")).toEqual([
      {
        type: "NUMBER",
        lexeme: "2",
        value: 2,
        line: 1,
        column: 1,
      },
      {
        type: "PLUS",
        lexeme: "+",
        line: 1,
        column: 3,
      },
      {
        type: "NUMBER",
        lexeme: "3",
        value: 3,
        line: 1,
        column: 5,
      },
      {
        type: "EOF",
        lexeme: "",
        line: 1,
        column: 6,
      },
    ]);
  });

  it("tokenizes an empty source", () => {
    expect(tokenize("")).toEqual([
      {
        type: "EOF",
        lexeme: "",
        line: 1,
        column: 1,
      },
    ]);
  });

  it("tracks line numbers across newlines", () => {
    expect(tokenize("1\n2")).toEqual([
      {
        type: "NUMBER",
        lexeme: "1",
        value: 1,
        line: 1,
        column: 1,
      },
      {
        type: "NUMBER",
        lexeme: "2",
        value: 2,
        line: 2,
        column: 1,
      },
      {
        type: "EOF",
        lexeme: "",
        line: 2,
        column: 2,
      },
    ]);
  });
});
