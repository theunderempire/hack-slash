import { Injectable } from '@angular/core';
import {MapObject} from '../map-object';
import {MapService} from '../../map/map.service';

@Injectable({
    providedIn: 'root'
})
export class CombatService {

    constructor(private mapService: MapService) {}

    initAttack(mapObject: MapObject) {
        this.mapService.addMapObject(mapObject.attack());
    }
}
