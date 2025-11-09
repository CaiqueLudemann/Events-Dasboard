import fs from "fs";
import path from "path";

const clientsPath = path.resolve("data", "clients.json");
const eventsPath = path.resolve("data", "events.json");
const eventTypesPath = path.resolve("data", "eventTypes.json");

export function loadClients() {
  const data = fs.readFileSync(clientsPath, "utf-8");
  return JSON.parse(data);
}

export function saveClients(clients) {
  fs.writeFileSync(clientsPath, JSON.stringify(clients, null, 2));
}

export function loadEvents() {
  const data = fs.readFileSync(eventsPath, "utf-8");
  return JSON.parse(data);
}

export function saveEvents(events) {
  fs.writeFileSync(eventsPath, JSON.stringify(events, null, 2));
}

export function loadEventTypes() {
  const data = fs.readFileSync(eventTypesPath, "utf-8");
  return JSON.parse(data);
}

export function saveEventTypes(eventTypes) {
  fs.writeFileSync(eventTypesPath, JSON.stringify(eventTypes, null, 2));
}

export function saveNewEvent(newEvent, clientId) {
  const clientList = loadClients();

  const clientIndex = clientList.findIndex(
    (client) => client.clientId === clientId
  );

  if (clientIndex === -1) {
    console.error(`ERROR: Client with ID ${clientId} not found`);
    return;
  }

  clientList[clientIndex].events.push(newEvent);

  fs.writeFileSync(clientsPath, JSON.stringify(clientList, null, 2));

  console.log(`Event added to ${clientId}`);

  return clientList[clientIndex];
}
