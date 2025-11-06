import { v4 as uuidv4 } from 'uuid';
import { Player } from './player.js';
import { broadcast, REQ } from '../requests/requests.js';
import { Shop } from './shop.js';
import { Fight } from './fight.js';
import { randomInRange, shuffle } from '../util/util.js';


export class Game {
    constructor(host) {
        this.players = [host];

        this.nbRounds = 0;
        this.hasStarted = false;
        this.state = 0;
        this.fight = new Fight();

        this.ID = uuidv4();
        this.code = Game.generateCode();
        this.seed = randomInRange(1, 1000000);
    }

    static generateCode() {
        const chars = "ABCDEFGHIJKLMNPQRSTUVWXYZ123456789";
        let code = "";
        for (let i = 0; i < 4; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return code;
    }

    static findGameByPlayerId(id, games) {
        for (const game of games.values()) {
            if (game.players.some(p => p.ws.id === id))
                return game;
        }
        return null;
    }

    static findGameByWs(ws, games) {
        for (const game of games.values()) {
            if (game.players.some(p => p.ws === ws)) return game;
        }
        return null;
    }

    static findPlayerByPlayerId(id, games) {
        for (const game of games.values()) {
            const player = game.players.find(p => p.ws.id === id);
            if (player) return player;
        }
        return null;
    }

    static createGame(ws, games, hostPseudo = "") {
        const player = new Player(ws);
        player.pseudo = hostPseudo;
        player.isHost = true;
        const game = new Game(player);
        games.set(game.ID, game);
        console.log(`${hostPseudo} a créé une game : ${JSON.stringify(game.code)}`);
        return game;
    }

    static joinGame(ws, games, joinPseudo = "", code = "") {
        let joinGame = -1;
        const player = new Player(ws);
        player.pseudo = joinPseudo;
        for (const game of games.values()) {
            if (game.code === code) {
                joinGame = game;
            } 
        }

        if (joinGame == -1)
            return -1;

        if (joinGame.players.length < 10) {
            joinGame.players.push(player);
            console.log(`${joinPseudo} a rejoint une game : ${JSON.stringify(joinGame.code)}`);
            return joinGame;
        }
        else
            return -1;
    }

    start() {
        if (this.players.length == 1)
            for (let index = 0; index < 7; index++) {
                this.players.push(new Player({ id: uuidv4(), isBot: true }));
            }
        
        if (this.players.length%2 == 1)
            this.players.push(new Player({ id: uuidv4(), isBot: true }));

        this.players = shuffle(this.players);

        for (let index = 0; index < this.players.length; index++) {
            this.players[index].colorID = index;
            for (let s = 0; s < this.players[index].ships.length; s++)
                this.players[index].ships[s].team = this.players[index].pseudo;
        }
                
        this.hasStarted = true;
        broadcast(this.players, REQ.GAME_START);

        setTimeout(() => {
            this.phaseShop();
        }, 100)
    }

    phaseShop() {
        this.state = 1;
        this.nbRounds++;
        this.players.forEach(player => {
            player.shop.money += Math.min(this.nbRounds, 10)
            player.shop.init();
        });
        broadcast(this.players, REQ.PHASE_SHOP, this);

        setTimeout(() => {
            this.phaseFight();
        }, 10000)
    }

    phaseFight() {
        this.state = 2;
        this.fight.init(this.players);
        broadcast(this.players, REQ.PHASE_FIGHT_START, this);
        setTimeout(() => {
            this.fight.start(this.players);
        }, 1000)
    }

}