import {BoundingBox} from './bounding-box';
import {Location} from '../map/location';

export class MapObject extends BoundingBox {
    constructor(protected location, protected size, private isPassable) {
        super(location, size);
    }

    protected setStroke(ctx, width: number, color: string) {
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
    }

    draw(ctx: CanvasRenderingContext2D) {
        const halfSize = this.getHalfSize();

        ctx.save();
        ctx.beginPath();
        this.setStroke(ctx, 1, '#666');
        ctx.rect(this.location.x - halfSize, this.location.y - halfSize, this.size, this.size);
        ctx.stroke();
        ctx.closePath();
        ctx.restore();
    }

    getHitBox() {
        return this.getBoundingBox();
    }

    getBoundingBox(): BoundingBox {
        const halfSize = this.getHalfSize();

        return new BoundingBox(
            new Location(this.location.x - halfSize, this.location.y - halfSize),
            this.size
        );
    }

    getIsPassable() {
        return this.isPassable;
    }

    getHalfSize() {
        return this.size / 2;
    }

    getLocation() {
        return this.location;
    }

    getSize() {
        return this.size;
    }

    getWidestDimension() {
        return Math.sqrt( (this.size * this.size) * 2 );
    }
}
