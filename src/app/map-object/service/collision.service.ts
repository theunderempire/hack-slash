import { Injectable } from '@angular/core';
import {MapObject} from '../map-object';
import {HitBox} from '../creature/hit-box';
import {Location} from '../../map/location';

@Injectable({
    providedIn: 'root'
})
export class CollisionService {

    // Rectangle-rectangle collision
    static detectCollision(creature: MapObject, candidate: MapObject): boolean {
        let result = false;

        if (creature !== candidate) {
            const candidateBox = candidate.getBoundingBox();
            const candidateLocation = candidateBox.getLocation();
            const candidateSize = candidateBox.getSize();
            const creatureBox = creature.getBoundingBox();
            const creatureLocation = creatureBox.getLocation();
            const creatureSize = creatureBox.getSize();

            result = this.doesCollide(creatureLocation, creatureSize, candidateLocation, candidateSize);
        }

        return result;
    }

    static detectHitBoxCollision(hitBox: HitBox, candidate: MapObject) {
        let result = false;

        if (hitBox.getOwner() !== candidate) {
            const candidateBox = candidate.getBoundingBox();
            const candidateLocation = candidateBox.getLocation();
            const candidateSize = candidateBox.getSize();
            const creatureBox = hitBox.getBoundingBox();
            const creatureLocation = creatureBox.getLocation();
            const creatureSize = creatureBox.getSize();

            result = this.doesCollide(creatureLocation, creatureSize, candidateLocation, candidateSize);
        }

        return result;
    }

    private static doesCollide(
        creatureLocation: Location,
        creatureSize: number,
        candidateLocation: Location,
        candidateSize: number
    ) {
        // TODO: for rotated boxes, rotate the location back to straight up and down, then compare
        return creatureLocation.x <= candidateLocation.x + candidateSize &&
            creatureLocation.x + creatureSize >= candidateLocation.x &&
            creatureLocation.y <= candidateLocation.y + candidateSize &&
            creatureLocation.y + creatureSize >= candidateLocation.y;
    }
}
