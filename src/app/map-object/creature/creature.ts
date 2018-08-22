import {Location} from '../../map/location';
import {Vector} from '../../../import/vector/vector';
import {MapObject} from '../map-object';
import {BoundingBox} from './bounding-box';
import {Weapon} from '../item/weapon/weapon';


export class Creature extends MapObject {
    private isMoving: {};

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

    private move(direction: string, dist?: number) {
        this.location['move' + direction](dist ? dist : this.speed);
    }

    private startMoving(direction) {
        this.isMoving[direction] = true;
    }

    private stopMoving(direction: string) {
        this.isMoving[direction] = false;
    }

    getBoundingBox() {
        const halfWidest = this.getWidestDimension() / 2;

        return new BoundingBox(
            new Location(this.location.x - halfWidest, this.location.y - halfWidest),
            this.facing,
            this.getWidestDimension()
        );
    }

    getHealth() {
        return this.health;
    }

    getMovementDirections() {
        return this.isMoving;
    }

    getSpeed() {
        return this.speed;
    }

    moveDown(dist?: number) {
        this.move('Down', dist);
    }

    moveLeft(dist?: number) {
        this.move('Left', dist);
    }

    moveRight(dist?: number) {
        this.move('Right', dist);
    }

    moveUp(dist?: number) {
        this.move('Up', dist);
    }

    setFacing(facing: Vector) {
        this.facing = facing;
    }

    startUp() {
        this.startMoving('Up');
    }

    startDown() {
        this.startMoving('Down');
    }

    startLeft() {
        this.startMoving('Left');
    }

    startRight() {
        this.startMoving('Right');
    }

    stopDown() {
        this.stopMoving('Down');
    }

    stopLeft() {
        this.stopMoving('Left');
    }

    stopRight() {
        this.stopMoving('Right');
    }

    stopUp() {
        this.stopMoving('Up');
    }
}
