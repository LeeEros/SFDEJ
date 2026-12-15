import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

let Alert;
let vite;

before(async () => {
  vite = await createServer({
    appType: "custom",
    configFile: false,
    optimizeDeps: { include: [], noDiscovery: true },
    server: { middlewareMode: true },
  });
  ({ default: Alert } = await vite.ssrLoadModule(
    "/src/components/ui/alert/Alert.tsx",
  ));
});

after(async () => {
  await vite?.close();
});

const renderAlert = (variant) =>
  renderToStaticMarkup(
    React.createElement(Alert, {
      variant,
      title: "Test title",
      message: "Test message",
    }),
  );

test("error alerts use assertive alert semantics", () => {
  assert.match(renderAlert("error"), /role="alert"/);
});

test("error icon inherits its variant color instead of hard-coding red", () => {
  const markup = renderAlert("error");

  assert.match(markup, /text-error-500/);
  assert.doesNotMatch(markup, /fill="#F04438"/);
});

test("non-error alerts use polite status semantics", () => {
  for (const variant of ["success", "warning", "info"]) {
    assert.match(renderAlert(variant), /role="status"/);
  }
});
