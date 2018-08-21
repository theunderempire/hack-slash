import { Injectable } from '@angular/core';
import {Player} from '../player/player';
import {Vector} from '../../../../import/vector/vector';
import {Location} from '../../../map/location';
import {Goblin} from '../types/goblin';

@Injectable({
    providedIn: 'root'
})
export class CreatureFactory {
    private idCounter: number;

    constructor() {
        this.idCounter = 2;
    }

    private getId() {
        return this.idCounter++;
    }

    getPlayer(location: Location, facing: Vector): Player {
        return new Player(location, facing);
    }

    getGoblin(location: Location, facing: Vector): Goblin {

        return new Goblin(location, facing, this.getId());
    }
}
