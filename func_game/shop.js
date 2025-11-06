import { Bonus } from "./bonus.js";
import { Player } from "./player.js";
import { Ship } from "./ship.js";

export class Shop {
    constructor() {
        this.money = 200; // 2

        this.upgradeShopLevel = 1;
        this.upgradeSizeLevel = 1;
        this.upgradeShopPrice = 6;
        this.upgradeSizePrice = 6;
        this.refreshPrice = 1;

        this.articles = [];
    }

    init() {
        this.refreshPrice = 0;
        this.refreshArticles();
    }

    refreshArticles() {
        if (this.money >= this.refreshPrice) {
            this.articles = [];
            for (let i = 0; i < 2 + this.upgradeShopLevel; i++) {
                const randArt = Bonus.getRandom();
                this.articles.push(new Bonus(randArt.name, randArt.ID, randArt.price, randArt.rarety, randArt.signal, randArt.stats));
            }
            this.money -= this.refreshPrice;
            this.refreshPrice++;
            return true;
        }
        return false;
    }

    upgradeShop() {
        if (this.money >= this.upgradeShopPrice && this.upgradeShopLevel < 4) {
            this.upgradeShopLevel++;
            this.money -= this.upgradeShopPrice;
            this.upgradeShopPrice += 6;
            return true;
        }
        return false;
    }

    upgradeSize(player) {
        if (this.money >= this.upgradeSizePrice) {
            this.upgradeSizeLevel++;
            this.money -= this.upgradeSizePrice;
            this.upgradeSizePrice *= 2;
            player.addShip();
            return true;
        }
        return false;
    }

    buy(player, bonus, bonusInd, potentialShip) {
        const shipID = potentialShip.ID;
        if (this.articles[bonusInd]) {
            if (this.articles[bonusInd].ID === bonus.ID && this.articles[bonusInd].price === bonus.price && this.articles[bonusInd].nb === bonus.nb) {
                const ship = player.ships.find((ship) => ship.ID === shipID);
                if (bonus.price <= this.money) {
                    if (ship) {
                        bonus.ship = ship.toWithoutBonus();
                        ship.addBonus(bonus);
                        this.articles[bonusInd] = undefined;
                        this.money -= bonus.price;
                        return player;
                    }
                }
            }
        }
        return false;
    }

    moveShip(player, potentialShip, xSpawn, ySpawn) {
        const ship = player.ships.find((ship) => ship.ID === potentialShip.ID);
        if (ship) {
            ship.xSpawn = xSpawn;
            ship.ySpawn = ySpawn;
        }
    }
}