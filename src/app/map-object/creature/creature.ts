import {Location} from '../../map/location';
import {Vector} from '../../../import/vector/vector';
import {MapObject} from '../map-object';
import {BoundingBox} from './bounding-box';
import {Weapon} from '../item/weapon/weapon';
import { Direction } from '../../map/direction.enum';


export class Creature extends MapObject {
    private isMoving: {};

    /**
     * A moveable, animate creature
     * @param location
     * @param facing
     * @param size
     * @param health
     * @param speed
     * @param weapons
     * @param id
     */
    constructor(
        location: Location,
        facing: Vector,
        size: number,
        health: number,
        private speed: number,
        weapons: Weapon[],
        private id: number,
    ) {
        super(location, facing, size, health, true, false, weapons);

        this.isMoving = {
            Up: false,
            Down: false,
            Left: false,
            Right: false
        };

        this.facing = this.facing.normalize();
    }

    /**
     * Returns the underlying bounding box for this creature
     */
    getBoundingBox() {
        const halfWidest = this.getWidestDimension() / 2;

        return new BoundingBox(
            new Location(this.location.x - halfWidest, this.location.y - halfWidest),
            this.facing,
            this.getWidestDimension()
        );
    }

    /**
     * Returns the directions the creature is currently moving
     */
    getMovementDirections() {
        return this.isMoving;
    }

    /**
     * Returns the speed of the creature
     */
    getSpeed() {
        return this.speed;
    }

    /**
     * Moves the creature in the passed direction, if dist is passed then only moves it that far
     * @param direction
     * @param dist
     */
    moveDirection(direction: Direction, dist?: number) {
        switch (direction) {
            case Direction.DOWN:
                this.move('Down', dist);
            break;
            case Direction.LEFT:
                this.move('Left', dist);
            break;
            case Direction.RIGHT:
                this.move('Right', dist);
            break;
            case Direction.UP:
                this.move('Up', dist);
            break;
        }
    }

    /**
     * Updates the facing of the creature
     * @param facing
     */
    setFacing(facing: Vector) {
        this.facing = facing;
    }

    /**
     * Starts the creature moving in the passed direction
     * @param direction
     */
    startDirection(direction: Direction) {
        switch (direction) {
            case Direction.DOWN:
                this.startMoving('Down');
            break;
            case Direction.LEFT:
                this.startMoving('Left');
            break;
            case Direction.RIGHT:
                this.startMoving('Right');
            break;
            case Direction.UP:
                this.startMoving('Up');
            break;
        }
    }

    /**
     * Stops the creature moving in the passed direction
     * @param direction
     */
    stopDirection(direction: Direction) {
        switch (direction) {
            case Direction.DOWN:
                this.stopMoving('Down');
            break;
            case Direction.LEFT:
                this.stopMoving('Left');
            break;
            case Direction.RIGHT:
                this.stopMoving('Right');
            break;
            case Direction.UP:
                this.stopMoving('Up');
            break;
        }
    }

    /**
     * Draws the creature to the pre-render canvas
     * @param points
     */
    protected drawShape(points: Location[]) {
        this.renderCtx.beginPath();
        this.setStroke(this.renderCtx, 1, '#F00');
        this.renderCtx.moveTo(points[0].x, points[0].y);
        this.renderCtx.lineTo(points[1].x, points[1].y);
        this.renderCtx.stroke();
        this.renderCtx.closePath();

        this.renderCtx.beginPath();
        this.setStroke(this.renderCtx, 1, '#000');
        this.renderCtx.moveTo(points[1].x, points[1].y);
        this.renderCtx.lineTo(points[2].x, points[2].y);
        this.renderCtx.lineTo(points[3].x, points[3].y);
        this.renderCtx.lineTo(points[0].x, points[0].y);
        this.renderCtx.stroke();
        this.renderCtx.closePath();
    }

    /**
     * Updates the creature's locaton
     * @param direction
     * @param dist
     */
    private move(direction: string, dist?: number) {
        this.location['move' + direction](dist ? dist : this.speed);
    }

    /**
     * Starts the creature moving in the passed direction
     * @param direction
     */
    private startMoving(direction) {
        this.isMoving[direction] = true;
    }

    /**
     * Stops the creature moving in the passed direction
     */
    private stopMoving(direction: string) {
        this.isMoving[direction] = false;
    }
}
