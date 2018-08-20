import {Location} from '../location';
import {Vector} from '../import/vector';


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

    // private getFacingAngle() {
    //     let angle = this.facing.angleFrom(new Vector(0, 1));
    //
    //     while (angle > 2 ) {
    //         angle -= 2;
    //     }
    //
    //     return angle;
    // }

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

    private stroke(ctx: CanvasRenderingContext2D) {
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#666666';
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

    draw(ctx: CanvasRenderingContext2D) {
        const halfSize = this.getHalfSize();

        ctx.rect(this.location.x - halfSize, this.location.y - halfSize, this.size, this.size);
        ctx.stroke();
        // const sqrt = Math.sqrt(this.size * this.size);
        // const midpoint = (sqrt / 2);
        // const centerPoint = new Location(this.location.x + (this.size / 2), this.location.y + (this.size / 2));
        //
        // const facingAngle = new Vector(this.facing.x, this.facing.y).angleFrom(new Vector(0, 1));
        //
        // let point1 = new Location(this.location.x, this.location.y);
        // point1 = this.rotatePoint(centerPoint, point1, facingAngle);
        // let point2 = new Location(this.location.x + this.size, this.location.y);
        // point2 = this.rotatePoint(centerPoint, point2, facingAngle);
        // let point3 = new Location(this.location.x + midpoint, this.location.y + midpoint);
        // point3 = this.rotatePoint(centerPoint, point3, facingAngle);
        //
        // ctx.beginPath();
        // ctx.moveTo(point1.x, point1.y);
        // ctx.lineTo(point2.x, point2.y);
        // ctx.lineTo(point3.x, point3.y);
        // ctx.closePath();
        // this.stroke(ctx);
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
        this.move('Right', dist);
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
}
