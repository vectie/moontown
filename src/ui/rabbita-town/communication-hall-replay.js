export const participants = event => [event.sender, ...event.recipients];

// Table queues retain causality. Looking ahead across independent tables makes
// concurrent dialogue possible without casting a person at two tables.
export function replayFrames(events) {
  const queues = new Map();
  for (const event of events) {
    if (!queues.has(event.table_id)) queues.set(event.table_id, { events: [], next: 0 });
    queues.get(event.table_id).events.push(event);
  }
  const frames = [];
  while (queues.size) {
    const ready = [...queues.values()].sort((a, b) => a.events[a.next].seq - b.events[b.next].seq);
    const first = ready[0].events[ready[0].next];
    const occupied = new Set();
    const frame = [];
    for (const queue of ready) {
      const event = queue.events[queue.next];
      if (event.seq > first.seq + 64 || frame.length === 3) break;
      const cast = participants(event);
      if (cast.some(actor => occupied.has(actor))) continue;
      cast.forEach(actor => occupied.add(actor));
      frame.push(event);
      if (++queue.next === queue.events.length) queues.delete(event.table_id);
    }
    frames.push(frame);
  }
  return frames;
}

export function assignDesks(previous, active, ranked, limit) {
  const seats = Array.from({ length: limit }, (_, slot) => previous[slot]);
  const required = new Set(active);
  for (const id of active) {
    if (seats.includes(id)) continue;
    const free = seats.indexOf(undefined);
    const slot = free >= 0 ? free : seats.findIndex(current => !required.has(current));
    if (slot >= 0) seats[slot] = id;
  }
  for (let slot = 0; slot < seats.length; slot++) {
    if (!seats[slot]) seats[slot] = ranked.find(id => !seats.includes(id));
  }
  return seats;
}
