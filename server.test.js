"use strict";

const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const { createServer } = require("../server.js");

const server = createServer();
let baseUrl;

before(async () => {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
});

test("serves the site but does not publish project notes", async () => {
  const homepage = await fetch(baseUrl);
  assert.equal(homepage.status, 200);
  assert.match(await homepage.text(), /Community Wellbeing Hub/);

  const notes = await fetch(`${baseUrl}/notes22.md`);
  assert.equal(notes.status, 404);
});

test("accepts valid demonstration submissions without echoing submitted data", async () => {
  const cases = [
    ["/api/booking", { name: "Fictional Person", email: "fictional@example.test", event: "Community Park Walk", access: "", consent: true }],
    ["/api/contact", { name: "Fictional Person", email: "fictional@example.test", topic: "Health and care", message: "Fictional message." }],
    ["/api/feedback", { rating: 4, comment: "Fictional feedback." }]
  ];

  for (const [endpoint, body] of cases) {
    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    const result = await response.json();
    assert.equal(response.status, 200);
    assert.match(result.message, /not (?:forwarded or )?saved/);
    assert.equal(JSON.stringify(result).includes(body.email || body.name || body.comment), false);
  }
});

test("rejects malformed, invalid, oversized and unsupported submissions", async () => {
  const invalidCases = [
    { path: "/api/booking", body: { name: "Test", email: "bad", event: "Event", consent: true } },
    { path: "/api/contact", body: { name: "Test", email: "test@example.test", message: "" } },
    { path: "/api/feedback", body: { rating: 8, comment: "Not a valid rating." } }
  ];

  for (const item of invalidCases) {
    const response = await fetch(`${baseUrl}${item.path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item.body)
    });
    assert.equal(response.status, 400);
    assert.ok((await response.json()).error);
  }

  const malformed = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{invalid"
  });
  assert.equal(malformed.status, 400);

  const unsupported = await fetch(`${baseUrl}/api/contact`, { method: "GET" });
  assert.equal(unsupported.status, 405);

  const wrongContentType = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: "not json"
  });
  assert.equal(wrongContentType.status, 415);

  const oversized = await fetch(`${baseUrl}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Test", email: "test@example.test", message: "x".repeat(9000) })
  });
  assert.equal(oversized.status, 413);
});
