import { OpenAPIHono, createRoute, z } from "@hono/zod-openapi";
import { swaggerUI } from "@hono/swagger-ui";

export const app = new OpenAPIHono();

const healthRoute = createRoute({
  method: "get",
  path: "/health",
  responses: {
    200: {
      description: "Service is up",
      content: {
        "application/json": {
          schema: z.object({ status: z.literal("ok") }),
        },
      },
    },
  },
});

app.openapi(healthRoute, (c) => c.json({ status: "ok" as const }, 200));

app.doc("/openapi.json", {
  openapi: "3.0.0",
  info: { title: "DDD Training API", version: "1.0.0" },
});

app.get("/docs", swaggerUI({ url: "/openapi.json" }));
