import type { UserId } from "#domain/common/value-objects/user-id.ts";

export interface PlaceReserved {
  stationId: string;
  userId: UserId;
}
