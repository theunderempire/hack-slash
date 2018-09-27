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
    private canvas: HTMLCanvasElement;
    private objects: BoundingBox[];
    private quadTree: QuadTree;

    /**
     * Holds all MapObjects (Non-creatures) during the execution of the application
     * @param creatureService
     */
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

    /**
     * Adds a BoundingBox to the objects array
     * @param mapObject BoundingBox
     */
    addMapObject(mapObject: BoundingBox) {
        this.objects.push(mapObject);
    }

    /**
     * Clears all HitBoxes from the objects array
     */
    clearHitBoxes() {
        this.objects = this.objects.filter((object) => {
            return !(object instanceof HitBox);
        });
    }

    /**
     * Returns the canvas element
     */
    getCanvas(): HTMLCanvasElement {
        return this.canvas;
    }

    /**
     * Returns the possible collision candidates with the BoundingBox passed
     * @param creature
     */
    getCollisionCandidates(creature: BoundingBox): MapObject[] {
        return this.quadTree.retrieve(creature);
    }

    /**
     * Returns all HitBoxes currently on the map
     */
    getHitBoxes(): HitBox[] {
        let hitBoxes;

        hitBoxes = this.objects.filter(function (object: BoundingBox) {
            return object instanceof HitBox;
        });

        return hitBoxes;
    }

    /**
     * Returns all non-creatures on the map
     */
    getMapObjects(): BoundingBox[] {
        return this.objects;
    }

    /**
     * Sets the canvas element
     * @param canvas
     */
    setCanvas(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
    }

    /**
     * Removes the passed object from the correct object array, whether creature or map object
     * @param object
     */
    removeObject(object: MapObject) {
        if (object instanceof Creature) {
            this.creatureService.removeCreature(object);
        } else if (object instanceof MapObject) {
            this.removeMapObject(object);
        }
    }

    /**
     * Fills the collision detection with all eligible objects
     * @param creatures
     */
    setCollisionObjects(creatures: Creature[]) {
        this.quadTree.clear();
        this.quadTree.insert(this.objects);
        this.quadTree.insert(creatures);
    }

    /**
     * Removes map objects from this object array
     * @param object
     */
    private removeMapObject(object: MapObject) {
        const objectIndex = this.objects.indexOf(object);

        this.objects.splice(objectIndex, 1);
    }
}
