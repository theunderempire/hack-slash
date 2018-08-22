import { Injectable } from '@angular/core';
import {Creature} from '../creature/creature';
import {Location} from '../../map/location';
import {Vector} from '../../../import/vector/vector';
import {CreatureFactory} from '../creature/factory/creature.factory';
import {Player} from '../creature/player/player';

@Injectable({
    providedIn: 'root'
})
export class CreatureService {
    private player: Player;
    private readonly creatureQueue: Creature[];

    constructor(private creatureFactory: CreatureFactory) {
        this.creatureQueue = [];
        this.player = this.creatureFactory.getPlayer(
            new Location(10, 10),
            new Vector(0, 1).normalize()
        );

        this.addCreature(
            this.creatureFactory.getGoblin(
                new Location(50, 50),
                new Vector(-1, -1)
            )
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

    removeCreature(creature: Creature) {
        console.log('remove creature', creature);
        const creatureIndex = this.creatureQueue.indexOf(creature);

        this.creatureQueue.splice(creatureIndex, 1);
    }

    setPlayer(player: Player) {
        this.player = player;
    }
}
