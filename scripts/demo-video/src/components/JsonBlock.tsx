import React from "react";
import { COLORS, FONTS } from "../theme";

type JsonTokenStyle = {
  readonly color?: string;
  readonly bold?: boolean;
};

export type JsonLine = {
  readonly indent?: number;
  readonly text: string;
  readonly styles?: Readonly<Record<string, JsonTokenStyle>>;
};

export const jsonLine = (
  indent: number,
  text: string,
  styles?: Readonly<Record<string, JsonTokenStyle>>,
): JsonLine => ({ indent, text, styles });

type TokenKind = "key" | "string" | "number" | "bool" | "punct";

const TOKEN_COLORS: Record<TokenKind, string> = {
  key: COLORS.syntaxKey,
  string: COLORS.syntaxString,
  number: COLORS.syntaxNumber,
  bool: COLORS.emeraldBright,
  punct: COLORS.darkSecondary,
};

const TOKEN_PATTERN =
  /"(?:[^"\\]|\\.)*"|-?\d+(?:\.\d+)?|\b(?:true|false|null)\b|[{}[\],:]|\s+|./g;

const classifyToken = (text: string, isKey: boolean): TokenKind => {
  if (text.startsWith('"')) {
    return isKey ? "key" : "string";
  }
  if (text === "true" || text === "false" || text === "null") {
    return "bool";
  }
  if (/^-?\d/.test(text)) {
    return "number";
  }
  return "punct";
};

const renderLineTokens = (line: JsonLine): React.ReactNode =>
  [...line.text.matchAll(TOKEN_PATTERN)].map((match) => {
    const text = match[0];
    const rest = line.text.slice(match.index + text.length);
    const kind = classifyToken(text, rest.trimStart().startsWith(":"));
    const style = line.styles?.[text];
    return (
      <span
        key={match.index}
        style={{
          color: style?.color ?? TOKEN_COLORS[kind],
          ...(style?.bold ? { fontWeight: 700 } : null),
        }}
      >
        {text}
      </span>
    );
  });

export const JsonLines: React.FC<{ lines: readonly JsonLine[] }> = ({
  lines,
}) => (
  <>
    {lines.map((line, lineIndex) => (
      <div
        key={lineIndex}
        style={line.indent ? { paddingLeft: line.indent } : undefined}
      >
        {renderLineTokens(line)}
      </div>
    ))}
  </>
);

export const JsonBlock: React.FC<{
  opacity: number;
  marginTop: number;
  padding: string;
  fontSize: number;
  lineHeight: number;
  borderColor?: string;
  color?: string;
  lines?: readonly JsonLine[];
  children?: React.ReactNode;
}> = ({
  opacity,
  marginTop,
  padding,
  fontSize,
  lineHeight,
  borderColor = COLORS.darkBorder,
  color,
  lines,
  children,
}) => (
  <div
    style={{
      opacity,
      marginTop,
      padding,
      backgroundColor: COLORS.darkElevated,
      border: `1px solid ${borderColor}`,
      borderRadius: 10,
      fontFamily: FONTS.mono,
      fontSize,
      lineHeight,
      ...(color ? { color } : null),
    }}
  >
    {lines ? <JsonLines lines={lines} /> : null}
    {children}
  </div>
);
