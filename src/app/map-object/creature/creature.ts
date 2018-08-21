import {Location} from '../../map/location';
import {Vector} from '../../../import/vector/vector';
import {MapObject} from '../map-object';
import {BoundingBox} from '../bounding-box';


export class Creature extends MapObject {
    private isMoving: {};
    private renderCanvas: HTMLCanvasElement;
    private renderCtx: CanvasRenderingContext2D;

    constructor(
        location: Location,
        private facing: Vector,
        size: number,
        private speed: number,
        private id: number
    ) {
        super(location, size, false);

        this.isMoving = {
            Up: false,
            Down: false,
            Left: false,
            Right: false
        };

        this.facing = this.facing.normalize();
        this.renderCanvas = document.createElement('canvas');
        this.renderCtx = this.renderCanvas.getContext('2d');
    }

    private clearRenderCanvas() {
        this.renderCtx.clearRect(0, 0, this.renderCanvas.width, this.renderCanvas.height);
    }

    private drawShape(points: Location[]) {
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

    private getRenderPoints(): Location[] {
        const widestDimension = this.getWidestDimension();
        const midpoint = new Location(widestDimension / 2, widestDimension / 2);
        const halfSize = this.getHalfSize();
        const facingAngle = this.facing.horizontalAngle();

        return [
            this.rotatePoint(midpoint, new Location(midpoint.x + halfSize, midpoint.y - halfSize), facingAngle),
            this.rotatePoint(midpoint, new Location(midpoint.x + halfSize, midpoint.y + halfSize), facingAngle),
            this.rotatePoint(midpoint, new Location(midpoint.x - halfSize, midpoint.y + halfSize), facingAngle),
            this.rotatePoint(midpoint, new Location(midpoint.x - halfSize, midpoint.y - halfSize), facingAngle)
        ];
    }

    private preRender() {
        this.clearRenderCanvas();

        // DEBUG show bounding box
        // this.renderCtx.strokeRect(0, 0, this.getWidestDimension(), this.getWidestDimension());

        this.drawShape(this.getRenderPoints());

        return this.renderCanvas;
    }

    private startMoving(direction) {
        this.isMoving[direction] = true;
    }

    private stopMoving(direction: string) {
        this.isMoving[direction] = false;
    }

    protected setStroke(ctx: CanvasRenderingContext2D, width, color) {
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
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

    attack() {
        // TODO
    }

    draw(ctx: CanvasRenderingContext2D): void {
        const halfSize = this.getWidestDimension() / 2;

        ctx.beginPath();
        ctx.drawImage(this.preRender(), this.location.x - halfSize, this.location.y - halfSize);
        ctx.closePath();
    }

    getBoundingBox() {
        const halfWidest = this.getWidestDimension() / 2;

        return new BoundingBox(
            new Location(this.location.x - halfWidest, this.location.y - halfWidest),
            this.getWidestDimension()
        );
    }

    getHitBox(): BoundingBox {
        // TODO
        return this.getBoundingBox();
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
