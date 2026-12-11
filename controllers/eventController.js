import { db } from "../server.js";

const getNextId = (items) =>
  items.length ? Math.max(...items.map((item) => Number(item.id) || 0)) + 1 : 1;

export const getAllEvents = (req, res) => {
  res.status(200).json(db.events);
};

export const getEventById = (req, res) => {
  const id = Number(req.params.id);
  const event = db.events.find((item) => Number(item.id) === id);

  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }

  res.status(200).json(event);
};

export const createEvent = (req, res) => {
  const { title, venue, date, price, capacity } = req.body;

  if (
    !title ||
    !venue ||
    !date ||
    price === undefined ||
    price === null ||
    capacity === undefined ||
    capacity === null
  ) {
    return res.status(400).json({
      error: "title, venue, date, price, and capacity are required",
    });
  }

  const newEvent = {
    id: getNextId(db.events),
    title,
    venue,
    date,
    price: Number(price),
    capacity: Number(capacity),
  };

  db.events.push(newEvent);
  res.status(201).json(newEvent);
};

export const updateEvent = (req, res) => {
  const id = Number(req.params.id);
  const index = db.events.findIndex((item) => Number(item.id) === id);

  if (index === -1) {
    return res.status(404).json({ error: "Event not found" });
  }

  const { title, venue, date, price, capacity } = req.body;

  if (
    !title ||
    !venue ||
    !date ||
    price === undefined ||
    price === null ||
    capacity === undefined ||
    capacity === null
  ) {
    return res.status(400).json({
      error: "title, venue, date, price, and capacity are required",
    });
  }

  const updatedEvent = {
    id: db.events[index].id,
    title,
    venue,
    date,
    price: Number(price),
    capacity: Number(capacity),
  };

  db.events[index] = updatedEvent;
  res.status(200).json(updatedEvent);
};

export const deleteEvent = (req, res) => {
  const id = Number(req.params.id);
  const index = db.events.findIndex((item) => Number(item.id) === id);

  if (index === -1) {
    return res.status(404).json({ error: "Event not found" });
  }

  const [deletedEvent] = db.events.splice(index, 1);
  res.status(200).json({ message: "Event deleted", event: deletedEvent });
};