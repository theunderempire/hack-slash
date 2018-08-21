import { Injectable } from '@angular/core';
import {MapObject} from '../map-object/map-object';
import {Location} from './location';
import {QuadTree} from '../../import/quad-tree/quad-tree';
import {Creature} from '../map-object/creature/creature';

@Injectable({
    providedIn: 'root'
})
export class MapService {
    canvas: HTMLCanvasElement;
    private objects: MapObject[];
    private quadTree: QuadTree;

    constructor() {
        this.quadTree = new QuadTree({x: 0, y: 0, width: 1400, height: 600}, false);
        this.objects = [];
        this.objects.push(
            new MapObject(new Location(100, 100), 50, false),
            new MapObject(new Location(400, 400), 50, false),
            new MapObject(new Location(400, 100), 50, false),
            new MapObject(new Location(100, 400), 50, false),
            new MapObject(new Location(250, 250), 50, false)
        );
    }

    getCollisionCandidates(creature: Creature): MapObject[] {
        return this.quadTree.retrieve(creature);
    }

    getMapObjects(): MapObject[] {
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
