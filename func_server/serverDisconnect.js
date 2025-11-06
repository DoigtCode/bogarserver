import { Game } from "../func_game/game.js";
import { broadcast, REQ } from "../requests/requests.js";

export function serverDisconnect(ws, games) {
    const game = Game.findGameByWs(ws, games);
    const player = Game.findPlayerByPlayerId(ws.id, games);

    if (!game) {
        console.log("Client déconnecté des ws (room non rejointe)");
        return;
    }

    console.log(`Le joueur ${ws.id} a quitté la game ${game.code}`);

    if (!game.hasStarted) {
        game.players = game.players.filter(p => p.ws !== ws);
        if (game.players.length <= 0) {
            games.delete(game.ID);
            console.log(`Game ${game.code} supprimée (vide)`);
        }
    } else {
        player.isAfk = true;
    }
        
    broadcast(game.players, REQ.GAME_UPDATE, game);
}