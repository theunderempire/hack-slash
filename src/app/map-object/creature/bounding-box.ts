import {Location} from '../../map/location';
import {MapObject} from '../map-object';
import {Vector} from '../../../import/vector/vector';

export class BoundingBox {
    protected color: string;
    protected owner: MapObject;

    constructor(protected location: Location, protected facing: Vector, protected size) {
        this.color = '#F00';
    }

    protected setStroke(ctx, width: number, color: string) {
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
    }

    draw(ctx: CanvasRenderingContext2D) {
        const halfSize = this.getHalfSize();

        ctx.save();
        ctx.beginPath();
        this.setStroke(ctx, 1, this.color);
        ctx.rect(this.location.x - halfSize, this.location.y - halfSize, this.size, this.size);
        ctx.stroke();
        ctx.closePath();
        ctx.restore();
    }

    getHalfSize() {
        return this.size / 2;
    }

    getLocation() {
        return this.location;
    }

    getOwner() {
        return this.owner;
    }

    getSize() {
        return this.size;
    }

    setOwner(owner: MapObject) {
        this.owner = owner;
    }
}
