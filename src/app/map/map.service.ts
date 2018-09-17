import { Injectable } from '@angular/core';
import {MapObject} from '../map-object/map-object';
import {Location} from './location';
import {QuadTree} from '../../import/quad-tree/quad-tree';
import {Creature} from '../map-object/creature/creature';
import {BoundingBox} from '../map-object/creature/bounding-box';
import {HitBox} from '../map-object/creature/hit-box';
import {Vector} from '../../import/vector/vector';
import {MapObjectFactory} from '../map-object/service/map-object-factory';
import {CreatureService} from '../map-object/handlers/creature.service';

@Injectable({
    providedIn: 'root'
})
export class MapService {
    canvas: HTMLCanvasElement;
    private objects: BoundingBox[];
    private quadTree: QuadTree;

    constructor(private creatureService: CreatureService) {
        const up = new Vector(0, -1);

        this.quadTree = new QuadTree({x: 0, y: 0, width: 1400, height: 600}, false);
        this.objects = [];
        this.objects.push(
            MapObjectFactory.getWall(new Location(100, 100), up),
            MapObjectFactory.getWall(new Location(400, 400), up),
            MapObjectFactory.getWall(new Location(400, 100), up),
            MapObjectFactory.getWall(new Location(100, 400), up),
            MapObjectFactory.getWall(new Location(250, 250), up)
        );
    }

    private removeMapObject(object: MapObject) {
        const objectIndex = this.objects.indexOf(object);

        this.objects.splice(objectIndex, 1);
    }

    addMapObject(mapObject: BoundingBox) {
        this.objects.push(mapObject);
    }

    clearHitBoxes() {
        this.objects = this.objects.filter((object) => {
            return !(object instanceof HitBox);
        });
    }

    getCollisionCandidates(creature: BoundingBox): MapObject[] {
        return this.quadTree.retrieve(creature);
    }

    getHitBoxes(): HitBox[] {
        const hitBoxes = [];

        for (const object of this.objects) {
            if (object instanceof HitBox) {
                hitBoxes.push(object);
            }
        }

        return hitBoxes;
    }

    getMapObjects(): BoundingBox[] {
        return this.objects;
    }

    setCanvas(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
    }

    removeObject(object: MapObject) {
        if (object instanceof Creature) {
            this.creatureService.removeCreature(object);
        } else if (object instanceof MapObject) {
            this.removeMapObject(object);
        }
    }

    setCollisionObjects(creatures: Creature[]) {
        this.quadTree.clear();
        this.quadTree.insert(this.objects);
        this.quadTree.insert(creatures);
    }
}
