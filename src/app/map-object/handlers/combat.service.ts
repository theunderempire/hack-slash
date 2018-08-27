import { Injectable } from '@angular/core';
import {MapObject} from '../map-object';
import {MapService} from '../../map/map.service';
import {CollisionService} from '../service/collision.service';

@Injectable({
    providedIn: 'root'
})
export class CombatService {

    constructor(
        private mapService: MapService
    ) {}

    private dealDamageToObject(object: MapObject, amount: number) {
        object.takeDamage(amount);
        this.checkIfDestroyed(object);
    }

    private checkIfDestroyed(object: MapObject) {
        if (object.getCurrentHealth() <= 0) {

            this.mapService.removeObject(object);
        }
    }

    detectHits() {
        const hitBoxes = this.mapService.getHitBoxes();

        for (const hitBox of hitBoxes) {
            const candidates = this.mapService.getCollisionCandidates(hitBox);

            for (const candidate of candidates) {
                if (hitBox.getOwner() !== candidate &&
                    CollisionService.detectHitBoxCollision(hitBox, candidate) &&
                    candidate.canTakeDamage()
                ) {
                    this.dealDamageToObject(candidate, hitBox.getDamage());
                }
            }
        }
    }

    initAttack(mapObject: MapObject) {
        this.mapService.addMapObject(mapObject.attack());
    }
}
