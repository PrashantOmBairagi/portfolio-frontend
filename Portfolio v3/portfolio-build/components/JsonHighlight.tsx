import { tokenizeJson, type JsonTokenKind } from "../lib/json-highlight";

const TOKEN_CLASSES: Record<JsonTokenKind, string> = {
  key: "text-flag",
  string: "text-fg",
  number: "text-muted",
  boolean: "text-flag",
  null: "text-flag",
  punctuation: "text-muted",
  whitespace: "",
  plain: "text-fg",
};

/**
 * Renders JSON as React text nodes. No HTML is generated from response data,
 * so values containing tags or event handlers remain inert text.
 */
export default function JsonHighlight({ json }: { json: string }) {
  return (
    <>
      {tokenizeJson(json).map((token, index) => {
        const className = TOKEN_CLASSES[token.kind];
        return className ? (
          <span key={index} className={className}>
            {token.text}
          </span>
        ) : (
          <span key={index}>{token.text}</span>
        );
      })}
    </>
  );
}
