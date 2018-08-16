import { Injectable } from '@angular/core';
import {Creature} from './creatures/creature';
import {Location} from './location';

@Injectable({
    providedIn: 'root'
})
export class CreatureService {
    private player: Creature;
    private creatureQueue: Creature[];

    constructor() {
        this.creatureQueue = [];
        this.player = new Creature(
            new Location(10, 10),
            10,
            2,
            1
        );
    }

    addCreature(creature: Creature) {
        this.creatureQueue.push(creature);
    }

    getCreatures() {
        const creatures = [];

        creatures[0] = this.player;

        return creatures.concat(this.creatureQueue);
    }

    getPlayer() {
        return this.player;
    }

    setPlayer(player: Creature) {
        this.player = player;
    }
}
