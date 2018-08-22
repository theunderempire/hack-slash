import {BoundingBox} from './bounding-box';
import {MapObject} from '../map-object';
import {Vector} from '../../../import/vector/vector';

export class HitBox extends BoundingBox {
    constructor(
        protected location,
        protected facing: Vector,
        protected size,
        protected owner: MapObject,
        protected damage: number
    ) {
        super(location, facing, size);
        this.setOwner(owner);
    }

    getBoundingBox(): BoundingBox {
        return new BoundingBox(this.location, this.facing, this.size);
    }

    getDamage() {
        return this.damage;
    }
}
