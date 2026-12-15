import type { UserId } from "../value-objects/user-id.ts";

export interface PlaceReserved {
  stationId: string;
  userId: UserId;
}
