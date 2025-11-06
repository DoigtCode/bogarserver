import { readJSON } from "../util/util.js";

export class Bonus {
    constructor(name, ID, price, rarety, signal, stats) {
        this.name = name;
        this.ID = ID;
        this.price = price;
        this.rarety = rarety;
        this.signal = signal
        this.stats = stats

        this.nb = 1;
        this.ship = -1;
    }

    static get(ID) {
        var tab = readJSON("./data/bonus.json");
        return tab[ID];
    }

    static getRandom() {
        var tab = readJSON("./data/bonus.json");
        var index = Math.floor(Math.random() * tab.length);
        return tab[index];
    }
}