import { generatePseudo } from "../util/util.js";
import { Ship } from "./ship.js";
import { Shop } from "./shop.js";

export class Player {
    constructor(ws) {
        this.ships = [];
        this.shop = new Shop();
        this.pseudo = generatePseudo(8);
        this.colorID = 0;
        this.ws = ws;
        this.isHost = false;
        this.isAfk = false;

        this.points = 100;
        this.streak = 0;

        this.addShip();
    }

    toJSON() {
        return {
            ships: this.ships,
            shop: this.shop,
            points: this.points,
            pseudo: this.pseudo,
            ID: this.ws.id,
            colorID: this.colorID,
            isAfk: this.isAfk,
            streak: this.streak
        }
    }

    addShip() {
        if (this.ships.length < 48) {
            let newShip;
            let isUnique = false;

            while (!isUnique) {
                // Génère des coordonnées aléatoires entre 0 et 100
                const randX = Math.floor(Math.random() * (18 * 8));
                const randY = Math.floor(Math.random() * (18 * 10));
                const x = Math.floor(randX / 18) * 18 + (18/2);
                const y = Math.floor(randY / 18) * 18 + (18/2)

                // Vérifie si un autre ship possède déjà ces coordonnées
                const collision = this.ships.some(ship => ship.xSpawn === x && ship.ySpawn === y);

                if (!collision) {
                    // Si aucune collision, crée le ship avec ces coordonnées
                    newShip = new Ship();
                    newShip.xSpawn = x;
                    newShip.ySpawn = y;
                    newShip.team = this.pseudo;
                    newShip.color = this.color;
                    isUnique = true;
                }
            }

            this.ships.push(newShip);
        }
    }
}