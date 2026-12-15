import { OpenAPIHono, createRoute, z } from "@hono/zod-openapi";
import type { ReserverPlaceUseCase } from "../../../application/usecase/reserver-place.usecase.ts";
import { UserId } from "../../../domain/value-objects/user-id.ts";

const reserverPlaceRoute = createRoute({
  method: "post",
  path: "/{stationId}/reservations",
  tags: ["Stations"],
  summary: "Reserve a place in a station",
  request: {
    params: z.object({ stationId: z.string().min(1) }),
    body: {
      required: true,
      content: {
        "application/json": {
          schema: z.object({ userId: z.string().min(1) }),
        },
      },
    },
  },
  responses: {
    201: { description: "Place reserved" },
    409: {
      description: "Reservation impossible",
      content: {
        "application/json": { schema: z.object({ error: z.string() }) },
      },
    },
  },
});

export function stationController(reserverPlace: ReserverPlaceUseCase) {
  const router = new OpenAPIHono();

  router.openapi(reserverPlaceRoute, (c) => {
    const { stationId } = c.req.valid("param");
    const { userId } = c.req.valid("json");

    try {
      reserverPlace.execute(stationId, new UserId(userId));
      return c.body(null, 201);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Unknown error";
      return c.json({ error: message }, 409);
    }
  });

  return router;
}
