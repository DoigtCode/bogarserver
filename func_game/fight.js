import { broadcast, REQ } from "../requests/requests.js";
import { Game } from "./game.js";

export class Fight {
    constructor() {
        this.fights = [];
    }

    init(players) {
        // Séparer les joueurs vivants et morts
        let alivePlayers = players.filter(p => p.points > 0);
        let deadPlayers = players.filter(p => p.points <= 0);

        // Mélanger les joueurs vivants
        alivePlayers.sort(() => Math.random() - 0.5);

        let pairs = [];

        while (alivePlayers.length > 0) {
            let player1 = alivePlayers.shift(); // prendre le premier joueur vivant
            let player2;

            if (alivePlayers.length > 0) {
                player2 = alivePlayers.shift(); // prendre le deuxième joueur vivant
            } else if (deadPlayers.length > 0) {
                // prendre le joueur mort avec le plus de points
                deadPlayers.sort((a, b) => b.points - a.points);
                player2 = deadPlayers.shift();
            } else {
                player2 = null; // au cas où il n'y aurait vraiment plus personne
            }

            pairs.push([player1, player2]);
        }

        this.fights = pairs;
    }

    start(players) {
        if (this.fights.length > 0) {
            const fight = this.fights[0];
            broadcast(players, REQ.PHASE_FIGHT, fight);
            this.fights.shift()
            return true;
        }
        return false;
    }

    verdict(games, lastShips, winID, looseID) {
        var winner = Game.findPlayerByPlayerId(winID, games);
        var looser = Game.findPlayerByPlayerId(looseID, games);
        var damages = 0; 

        for (let iShip = 0; iShip < lastShips.length; iShip++) {
            damages += lastShips[iShip].level;
        }
        damages *= winner.shop.upgradeShopLevel;
        looser.points -= damages;

        if (winner.streak >= 0 && winner.streak < 5)
            winner.streak++;
        else
            winner.streak = Math.max(0, winner.streak);

        if (looser.streak <= 0 && looser.streak > -5)
            looser.streak--;
        else
            looser.streak = Math.min(0, looser.streak);

        
        winner.shop.money += Math.abs(winner.streak);
        looser.shop.money += Math.abs(looser.streak);
    }
}