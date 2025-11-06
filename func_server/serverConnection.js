import { serverDisconnect } from "./serverDisconnect.js";
import { serverMessage } from "./serverMessage.js";
import { v4 as uuidv4 } from 'uuid';

export function serverConnection(ws, games) {
    console.log("Nouveau client connecté");
    ws.id = uuidv4();
    ws.isBot = false;

    ws.on("message", (data) => serverMessage(ws, data, games));
    ws.on("close", () => serverDisconnect(ws, games));
}