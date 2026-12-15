import { Hono } from 'hono'
import { ReserverPlaceUseCase } from '../application/usecase/reserver-place.usecase.ts';
import type { UserId } from '../domain/value-objects/user-id.ts';
import { InMemoryStationRepository } from './in-memory.station.repository.ts';
import { InMemoryEventBus } from './event-bus.ts';

const app = new Hono()
const stationRepository = new InMemoryStationRepository();
const eventBus = new InMemoryEventBus();


app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.post('/book-station', async (c) => {
  const { userId, stationId } = await c.req.json<{userId: string, stationId: string}>()

  const booking = new ReserverPlaceUseCase(stationRepository, eventBus)

  booking.execute(stationId, userId as unknown as UserId)

  return c.json({ httpStatus: 200, message: `Station ${stationId} booked for user ${userId}` })
})

export default app
