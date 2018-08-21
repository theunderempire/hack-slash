import {BoundingBox} from '../creatures/bounding-box';

export class MapObject {
    constructor(protected location, protected size, private isPassable) {}

    draw(ctx: CanvasRenderingContext2D) {
        const halfSize = this.getHalfSize();

        ctx.rect(this.location.x - halfSize, this.location.y - halfSize, this.size, this.size);
        ctx.stroke();
    }

    getBounds(): BoundingBox {
        const halfSize = this.getHalfSize();

        return new BoundingBox(
            this.location.x - halfSize,
            this.location.y - halfSize,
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
