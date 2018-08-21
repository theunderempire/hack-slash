import { Injectable } from '@angular/core';
import {Creature} from './creature';
import {Location} from '../../map/location';
import {Vector} from '../../../import/vector/vector';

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
            new Vector(0, 1).normalize(),
            15,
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
