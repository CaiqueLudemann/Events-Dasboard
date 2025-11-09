import express from "express";
import cors from "cors";
import crypto from "crypto";
import {
  loadClients,
  loadEvents,
  loadEventTypes,
  saveClients,
  saveEventTypes,
} from "./src/config/db.js";
import { saveNewEvent } from "./src/config/db.js";

const app = express();
const PORT = 8000;

app.use(cors());
app.use(express.json());

app.get("/client-list", (req, res) => {
  const clients = loadClients();
  res.json(clients);
});

app.post("/client-list/new-event", (req, res) => {
  const {
    clientId,
    eventType,
    eventDate,
    startTime,
    endTime,
    additionalServices,
    serviceCharges,
    rentalCharge,
    paymentMethod,
    isDone,
  } = req.body;
  const clients = loadClients();
  const client = req.body.clientId;
  const newEvent = {
    eventId: crypto.randomUUID(),
    eventType,
    eventDate,
    startTime,
    endTime,
    additionalServices,
    serviceCharges,
    rentalCharge,
    paymentMethod,
    isDone,
  };

  const updatedClient = saveNewEvent(newEvent, clientId);

  if (!updatedClient) {
    return res.status(404).json({ message: "Client not found" });
  }

  res.status(201).json({
    message: "Event added successfully",
    client: updatedClient,
  });
});

app.post("/new-client", (req, res) => {
  const clients = loadClients();

  const clientId =
    req.body.clientName.replace(/ /g, "").toLowerCase() + req.body.clientCPF;

  const newClient = {
    clientId,
    ...req.body,
    events: [],
  };

  clients.push(newClient);
  saveClients(clients);
  console.log("added new client here", newClient);

  res
    .status(201)
    .json({ message: "Client added successfully", client: newClient });
});

app.get("/event-types", (req, res) => {
  const eventTypes = loadEventTypes();
  res.json(eventTypes);
});

app.post("/new-event-type", (req, res) => {
  const events = loadEventTypes();
  const newEvent = req.body;

  events.push(newEvent);
  saveEventTypes(events);
  console.log("added new event type", newEvent);
  res
    .status(201)
    .json({ message: "Event added successfully", event: newEvent });
  // saveEventTypes(insert formated new eventType)
});

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});
