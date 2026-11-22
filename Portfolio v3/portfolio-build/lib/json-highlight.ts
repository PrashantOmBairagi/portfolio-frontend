export type JsonTokenKind =
  | "key"
  | "string"
  | "number"
  | "boolean"
  | "null"
  | "punctuation"
  | "whitespace"
  | "plain";

export interface JsonToken {
  kind: JsonTokenKind;
  text: string;
}

const TOKEN_PATTERN =
  /"(?:\\.|[^"\\])*"|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|\btrue\b|\bfalse\b|\bnull\b|[{}[\],:]|\s+/g;

/**
 * Formats an unknown API value for display. If the value cannot be serialized
 * (for example a circular object), fall back to its string form rather than
 * throwing inside the request handler.
 */
export function formatJsonResponse(value: unknown): string {
  try {
    const serialized = JSON.stringify(value, null, 2);
    return typeof serialized === "string" ? serialized : String(value);
  } catch {
    return String(value);
  }
}

/**
 * Tokenises a JSON string into plain text tokens. The caller renders each
 * token as a React text node, so response values are never interpreted as
 * HTML. Malformed JSON is returned as one inert text token.
 */
export function tokenizeJson(input: string): JsonToken[] {
  let normalized: string;

  try {
    const serialized = JSON.stringify(JSON.parse(input), null, 2);
    normalized = typeof serialized === "string" ? serialized : input;
  } catch {
    return [{ kind: "plain", text: input }];
  }

  const matches = normalized.match(TOKEN_PATTERN);

  if (!matches || matches.join("") !== normalized) {
    return [{ kind: "plain", text: input }];
  }

  return matches.map((text, index) => {
    let kind: JsonTokenKind;

    if (/^\s+$/.test(text)) {
      kind = "whitespace";
    } else if ("{}[],:".includes(text)) {
      kind = "punctuation";
    } else if (text.startsWith('"')) {
      let next = index + 1;
      while (next < matches.length && /^\s+$/.test(matches[next])) next += 1;
      kind = matches[next] === ":" ? "key" : "string";
    } else if (text === "true" || text === "false") {
      kind = "boolean";
    } else if (text === "null") {
      kind = "null";
    } else {
      kind = "number";
    }

    return { kind, text };
  });
}
