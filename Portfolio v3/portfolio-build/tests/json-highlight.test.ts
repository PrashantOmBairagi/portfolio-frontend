import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import JsonHighlight from "../components/JsonHighlight";
import { formatJsonResponse, tokenizeJson } from "../lib/json-highlight";

test("malicious JSON values render as inert text", () => {
  const json = JSON.stringify(
    {
      name: '<img src=x onerror="alert(1)">',
      note: "</span><script>alert('xss')</script>",
      nested: { handler: '" onmouseover="alert(2)' },
    },
    null,
    2
  );

  const markup = renderToStaticMarkup(createElement(JsonHighlight, { json }));

  assert.doesNotMatch(markup, /<img\b/i);
  assert.doesNotMatch(markup, /<script\b/i);
  assert.doesNotMatch(markup, /\sonerror="/i);
  assert.doesNotMatch(markup, /\sonmouseover="/i);
  assert.match(markup, /&lt;img/);
  assert.match(markup, /&lt;script/);
});

test("malformed JSON renders as inert text", () => {
  const json = '{"name": "<img src=x onerror=alert(1)>"';
  const markup = renderToStaticMarkup(createElement(JsonHighlight, { json }));

  assert.doesNotMatch(markup, /<img\b/i);
  assert.match(markup, /&lt;img/);
});

test("tokenizer classifies JSON tokens", () => {
  const tokens = tokenizeJson(
    '{"key":"value","count":1,"enabled":true,"missing":null}'
  );
  const classified = tokens
    .filter((token) => token.kind !== "whitespace" && token.kind !== "punctuation")
    .map((token) => `${token.kind}:${token.text}`);

  assert.deepEqual(classified, [
    'key:"key"',
    'string:"value"',
    'key:"count"',
    "number:1",
    'key:"enabled"',
    "boolean:true",
    'key:"missing"',
    "null:null",
  ]);
});

test("formatJsonResponse survives non-serializable values", () => {
  const circular: Record<string, unknown> = {};
  circular.self = circular;

  assert.equal(formatJsonResponse(circular), "[object Object]");
  assert.equal(formatJsonResponse(undefined), "undefined");
  assert.equal(formatJsonResponse({ ok: true }), '{\n  "ok": true\n}');
});
