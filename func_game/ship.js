import { v4 as uuidv4 } from 'uuid';
import { generateShipName } from '../util/util.js';

export class Ship {
    constructor() {
        this.xSpawn = 45;
        this.ySpawn = 81;

        this.level = 1;

        this.name = generateShipName();

        this.hpMax = 50;
        this.hp = this.hpMax;

        this.attackDamage = 10;
        this.attackSpeed = 60; // 60
        this.attackSpeedI = this.attackSpeed / 2;
        this.attackRange = 50; // 50
        this.attackImprec = 5;

        this.bulletSpeed = 2;
        this.moveSpeed = 1;
        this.dodgeChance = 5;
        this.dodgeI = 30;
        this.armor = 0;

        this.ID = uuidv4();

        this.bonus = [];
    }

    toWithoutBonus() {
        const { bonus, ...cleaned } = this;
        return cleaned;
    }

    addBonus(bonus) {
        var exist = false;
        this.bonus.forEach(elem => {
            if (elem.ID === bonus.ID) {
                elem.nb += bonus.nb;
                exist = true;
                return;
            }
        });
        if (!exist)
        {
            bonus.nb = 1;
            this.bonus.push(bonus);
        }
    }
}