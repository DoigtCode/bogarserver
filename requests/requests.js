import zlib from "zlib"

export const REQ = {
    GAME_CREATE:0,
    GAME_JOIN:1,
    GAME_START: 2,
    GAME_UPDATE: 3,
    PHASE_SHOP:4,
    PHASE_FIGHT:5,
    PHASE_FIGHT_START: 6,
    PHASE_RANK: 7 ,
    PLAYER_BUY:8,
    PLAYER_EQUIP:9 ,
    PLAYER_UPGRADE_SIZE:10 ,
    PLAYER_UPGRADE_SHOP: 11,
    PLAYER_REFRESH: 12,
    PLAYER_MOVE : 13,
    HOST_WIN:14,
    HOST_SEND_REPLAY: 15, 
    HOST_NEXT_FIGHT : 16
}

export function sendRequest(ws, reqID, data = {}) {
    if (ws.readyState === ws.OPEN && !ws.isBot) {
        const json = JSON.stringify({
            reqID,  // identifiant de la requête
            data     // données associées
        })
        const compressed = zlib.deflateSync(Buffer.from(json));
        const sizeBuffer = Buffer.alloc(4);
        sizeBuffer.writeUInt32LE(compressed.length, 0);
        const message = Buffer.concat([sizeBuffer, compressed]);
        ws.send(message);
    } else {
        //console.warn("Impossible d'envoyer, ws fermé ou non ouvert");
    }
}

export function broadcast(players, reqID, data = {}) {
    try {
        for (const player of players) {
            sendRequest(player.ws, reqID, data);
        }
    } catch (err) {
        console.log(`Broadcast échoué : ${err}`);
    }
    
}