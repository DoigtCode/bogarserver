import { WebSocketServer } from "ws";
import { serverConnection } from "./func_server/serverConnection.js";
import { Player } from "./func_game/player.js";

const PORT = 8090;
const wss = new WebSocketServer({ port: PORT });

const games = new Map();

wss.on("connection", (ws) => serverConnection(ws, games));
