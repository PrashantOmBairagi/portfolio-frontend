import { tokenizeJson, type JsonTokenKind } from "../lib/json-highlight";

const TOKEN_CLASSES: Record<JsonTokenKind, string> = {
  key: "text-[#ff6b52]",
  string: "text-emerald-300",
  number: "text-amber-300",
  boolean: "text-purple-400",
  null: "text-purple-400",
  punctuation: "",
  whitespace: "",
  plain: "",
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
