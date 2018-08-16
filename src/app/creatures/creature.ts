import {Location} from '../location';

export class Creature {
    private readonly isMoving: {};

    constructor(
        private location: Location,
        private size: number,
        private speed: number,
        private id: number
    ) {
        this.isMoving = {
            Up: false,
            Down: false,
            Left: false,
            Right: false
        };
    }

    private move(direction: string, dist?: number) {
        if (this.isMoving[direction]) {
            const moveSpeed = dist ? dist : this.speed;

            this.location['move' + direction](moveSpeed);
            this.isMoving[direction] = true;
        }
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.rect(this.location.x, this.location.y, this.size, this.size);
        ctx.fill();
    }

    getLocation() {
        return this.location;
    }

    getMovementDirections() {
        return this.isMoving;
    }

    getSize() {
        return this.size;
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
        this.move('Right');
    }

    moveUp(dist?: number) {
        this.move('Up', dist);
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

    private startMoving(direction) {
        this.isMoving[direction] = true;
    }

    private stopMoving(direction: string) {
        this.isMoving[direction] = false;
    }
}
