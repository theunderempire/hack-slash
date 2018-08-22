import {BoundingBox} from './creature/bounding-box';
import {Location} from '../map/location';
import {Weapon} from './item/weapon/weapon';
import {HitBox} from './creature/hit-box';
import {Vector} from '../../import/vector/vector';

export class MapObject extends BoundingBox {
    selectedWeapon: Weapon;

    constructor(protected location, protected facing: Vector, protected size, private isPassable, protected weapons: Weapon[]) {
        super(location, facing, size);
        this.color = '#666';
        this.selectedWeapon = this.weapons[0];
    }

    attack(): HitBox {
        return this.selectedWeapon.attack(this.location, this);
    }

    getHitBox() {
        return this.getBoundingBox();
    }

    getBoundingBox(): BoundingBox {
        const halfSize = this.getHalfSize();

        return new BoundingBox(
            new Location(this.location.x - halfSize, this.location.y - halfSize),
            this.facing,
            this.size
        );
    }

    getFacing() {
        return this.facing;
    }

    getIsPassable() {
        return this.isPassable;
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
