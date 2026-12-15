import { expect, test } from "vitest";
import { app } from "./app.ts";

test("GET /health returns ok", async () => {
  const res = await app.request("/health");

  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({ status: "ok" });
});

test("GET /openapi.json exposes the health route", async () => {
  const res = await app.request("/openapi.json");

  expect(res.status).toBe(200);
  const spec = await res.json();
  expect(spec.paths["/health"]).toBeDefined();
});
