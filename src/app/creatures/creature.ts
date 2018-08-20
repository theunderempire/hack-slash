import {Location} from '../map/location';
import {Vector} from '../../import/vector/vector';


export class Creature {
    private isMoving: {};

    constructor(
        private location: Location,
        private facing: Vector,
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
        }
    }

    private startMoving(direction) {
        this.isMoving[direction] = true;
    }

    private stopMoving(direction: string) {
        this.isMoving[direction] = false;
    }

    private stroke(ctx: CanvasRenderingContext2D, width, color) {
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.stroke();
    }

    // From https://stackoverflow.com/questions/2259476/rotating-a-point-about-another-point-2d
    private rotatePoint(pivotPoint: Location, pointToRotate: Location, angle: number) {
        const s = Math.sin(angle);
        const c = Math.cos(angle);

        // translate point back to origin:
        pointToRotate.x -= pivotPoint.x;
        pointToRotate.y -= pivotPoint.y;

        // rotate point
        const xNew = pointToRotate.x * c - pointToRotate.y * s;
        const yNew = pointToRotate.x * s + pointToRotate.y * c;

        // translate point back:
        pointToRotate.x = xNew + pivotPoint.x;
        pointToRotate.y = yNew + pivotPoint.y;

        return pointToRotate;
    }

    draw(ctx: CanvasRenderingContext2D): void {
        const halfSize = this.getHalfSize();
        const facingAngle = this.facing.horizontalAngle();

        let point1 = new Location(this.location.x + halfSize, this.location.y - halfSize);
        point1 = this.rotatePoint(this.location, point1, facingAngle);
        let point2 = new Location(this.location.x + halfSize, this.location.y + halfSize);
        point2 = this.rotatePoint(this.location, point2, facingAngle);
        let point3 = new Location(this.location.x - halfSize, this.location.y + halfSize);
        point3 = this.rotatePoint(this.location, point3, facingAngle);
        let point4 = new Location(this.location.x - halfSize, this.location.y - halfSize);
        point4 = this.rotatePoint(this.location, point4, facingAngle);

        ctx.beginPath();
        ctx.moveTo(point1.x, point1.y);
        ctx.lineTo(point2.x, point2.y);
        this.stroke(ctx, 1, '#F00');

        ctx.beginPath();
        ctx.moveTo(point2.x, point2.y);
        ctx.lineTo(point3.x, point3.y);
        ctx.lineTo(point4.x, point4.y);
        ctx.lineTo(point1.x, point1.y);
        this.stroke(ctx, 1, '#000');
    }

    getHalfSize() {
        return this.size / 2;
    }

    getLocation() {
        return this.location;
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
