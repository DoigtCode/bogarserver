import { Game } from "../func_game/game.js";
import { Shop } from "../func_game/shop.js";
import { broadcast, REQ, sendRequest } from "../requests/requests.js";
import { VERSION } from "../util/const.js";

export function serverMessage(ws, _data, games) {
    let data_struct;
    let data;

    try {
        data_struct = JSON.parse(_data);
        data = data_struct.data;
    } catch (err) {
        return console.warn("JSON invalide : " + err);
    }

    switch (data_struct.reqID) {
        case REQ.GAME_CREATE:
            if (data.version != VERSION) break;
            const newGame = Game.createGame(ws, games, data.pseudo.slice(0, 8));
            sendRequest(ws, REQ.GAME_CREATE, newGame);
            break;
        
        case REQ.GAME_JOIN:
            if (data.version != VERSION) break;
            const joinGame = Game.joinGame(ws, games, data.pseudo.slice(0, 8), data.code);
            if (joinGame)
                broadcast(joinGame.players, REQ.GAME_JOIN, joinGame);
            else
                sendRequest(ws, REQ.GAME_JOIN, joinGame);
            break;
        
        case REQ.GAME_START:
            var game = Game.findGameByPlayerId(ws.id, games);
            game.start();
            break;
        
        case REQ.PLAYER_REFRESH:
            var game = Game.findGameByPlayerId(ws.id, games);
            var player = Game.findPlayerByPlayerId(ws.id, games);
            if (player.shop.refreshArticles())
                sendRequest(ws, REQ.PLAYER_REFRESH, game);
            break;
        
        case REQ.PLAYER_UPGRADE_SHOP:
            var game = Game.findGameByPlayerId(ws.id, games);
            var player = Game.findPlayerByPlayerId(ws.id, games);
            if (player.shop.upgradeShop())
                sendRequest(ws, REQ.PLAYER_UPGRADE_SHOP, game);
            break;
        
        case REQ.PLAYER_UPGRADE_SIZE:
            var game = Game.findGameByPlayerId(ws.id, games);
            var player = Game.findPlayerByPlayerId(ws.id, games);
            if (player.shop.upgradeSize(player))
                sendRequest(ws, REQ.PLAYER_UPGRADE_SIZE, game);
            break;
        
        case REQ.PLAYER_MOVE:
            var game = Game.findGameByPlayerId(ws.id, games);
            var player = Game.findPlayerByPlayerId(ws.id, games);
            player.shop.moveShip(player, data, data.xSpawn, data.ySpawn);
            sendRequest(ws, REQ.PLAYER_MOVE, game);
            break;
        
        case REQ.PLAYER_BUY:
            var game = Game.findGameByPlayerId(ws.id, games);
            var player = Game.findPlayerByPlayerId(ws.id, games);
            player.shop.buy(player, data.bonus, data.bonusInd, data.potentialShip);
            sendRequest(ws, REQ.PLAYER_BUY, game);
            console.log(player.ships)
            break;
        
        case REQ.HOST_WIN:
            var game = Game.findGameByPlayerId(ws.id, games);
            var player = Game.findPlayerByPlayerId(ws.id, games);
            if (player.isHost) {
                if (data.winID != undefined || data.looseID != undefined) {
                    game.fight.verdict(games, data.lastShips, data.winID, data.looseID);
                    broadcast(game.players, REQ.HOST_WIN, { game: game, winner: Game.findPlayerByPlayerId(data.winID, games), looser: Game.findPlayerByPlayerId(data.looseID, games) });
                } else {
                    broadcast(game.players, REQ.HOST_WIN, { game: game, winner: undefined, looser: undefined });
                }
                
                
            }
            break;

        case REQ.HOST_SEND_REPLAY :
            var game = Game.findGameByPlayerId(ws.id, games);
            var player = Game.findPlayerByPlayerId(ws.id, games);

            if (player.isHost) {
                var replay = data.replay;
                var len = replay.length;
                var min = 0;
                var max = 300;
                broadcast(game.players, REQ.HOST_SEND_REPLAY, replay);

                /*var intervalId = setInterval(() => {
                    if (max < len - 1) {
                        min = max + 1;
                        max = max + 30;
                        if (max > len - 1) max = len - 1;
                        broadcast(game.players, REQ.HOST_SEND_REPLAY, replay.slice(min, max));
                    } else {
                        clearInterval(intervalId);
                    }
                }, 500)*/
            }
            break;
        
        case REQ.HOST_NEXT_FIGHT:
            var game = Game.findGameByPlayerId(ws.id, games);
            var player = Game.findPlayerByPlayerId(ws.id, games);

            if (player.isHost) {
                setTimeout(() => {
                    if (!game.fight.start(game.players))
                    {
                        broadcast(game.players, REQ.PHASE_RANK);
                        setTimeout(() => {
                            game.phaseShop();     
                        }, 5000)
                    }
                }, 3000)
            }
            break;
        

        default:
            console.log("Message sans type :", data);
    }
}