import { Injectable } from '@angular/core';
import {MapObject} from '../map-object/map-object';
import {Location} from './location';
import {QuadTree} from '../../import/quad-tree/quad-tree';
import {Creature} from '../map-object/creature/creature';
import {BoundingBox} from '../map-object/creature/bounding-box';
import {HitBox} from '../map-object/creature/hit-box';
import {Vector} from '../../import/vector/vector';

@Injectable({
    providedIn: 'root'
})
export class MapService {
    canvas: HTMLCanvasElement;
    private objects: BoundingBox[];
    private quadTree: QuadTree;

    constructor() {
        this.quadTree = new QuadTree({x: 0, y: 0, width: 1400, height: 600}, false);
        this.objects = [];
        const up = new Vector(0, -1);
        this.objects.push(
            new MapObject(new Location(100, 100), up, 50, false, []),
            new MapObject(new Location(400, 400), up, 50, false, []),
            new MapObject(new Location(400, 100), up, 50, false, []),
            new MapObject(new Location(100, 400), up, 50, false, []),
            new MapObject(new Location(250, 250), up, 50, false, [])
        );
    }

    addMapObject(mapObject: BoundingBox) {
        this.objects.push(mapObject);
    }

    clearHitBoxes() {
        this.objects = this.objects.filter((object) => {
            return !(object instanceof HitBox);
        });
    }

    getCollisionCandidates(creature: Creature): MapObject[] {
        return this.quadTree.retrieve(creature);
    }

    getMapObjects(): BoundingBox[] {
        return this.objects;
    }

    setCanvas(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
    }

    setCollisionObjects(creatures: Creature[]) {
        this.quadTree.clear();
        this.quadTree.insert(this.objects);
        this.quadTree.insert(creatures);
    }
}
