import { OpenAPIHono, createRoute, z } from "@hono/zod-openapi";
import { swaggerUI } from "@hono/swagger-ui";
import type { ReserverPlaceUseCase } from "#application/station/usecase/reserver-place.usecase.ts";
import { stationController } from "#infrastructure/station/http/controllers/station.controller.ts";

export function createApp(deps: { reserverPlace: ReserverPlaceUseCase }) {
  const app = new OpenAPIHono();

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

  app.route("/stations", stationController(deps.reserverPlace));

  return app;
}
