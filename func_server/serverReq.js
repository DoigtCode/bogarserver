export function sendReq(ws, obj) {
    try { ws.send(JSON.stringify(obj)); } catch (e) { }
}