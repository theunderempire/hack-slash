import {BoundingBox} from './creature/bounding-box';
import {Location} from '../map/location';
import {Weapon} from './item/weapon/weapon';
import {HitBox} from './creature/hit-box';
import {Vector} from '../../import/vector/vector';

export class MapObject extends BoundingBox {
    selectedWeapon: Weapon;
    protected currentHealth: number;

    constructor(
        protected location,
        protected facing: Vector,
        protected size,
        protected health: number,
        protected damageable: boolean,
        private isPassable,
        protected weapons: Weapon[]
    ) {
        super(location, facing, size);
        this.color = '#666';
        this.currentHealth = health;
        this.selectedWeapon = this.weapons[0];
    }

    protected drawShape(points: Location[]) {
        this.renderCtx.beginPath();
        this.setStroke(this.renderCtx, 1, '#000');
        this.renderCtx.moveTo(points[0].x, points[0].y);
        this.renderCtx.lineTo(points[1].x, points[1].y);
        this.renderCtx.moveTo(points[1].x, points[1].y);
        this.renderCtx.lineTo(points[2].x, points[2].y);
        this.renderCtx.lineTo(points[3].x, points[3].y);
        this.renderCtx.lineTo(points[0].x, points[0].y);
        this.renderCtx.stroke();
        this.renderCtx.closePath();
    }

    attack(): HitBox {
        return this.selectedWeapon.attack(this.location, this);
    }

    getBoundingBox(): BoundingBox {
        const halfSize = this.getHalfSize();

        return new BoundingBox(
            new Location(this.location.x - halfSize, this.location.y - halfSize),
            this.facing,
            this.size
        );
    }

    getCurrentHealth() {
        return this.currentHealth;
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

    takeDamage(damage: number) {
        this.currentHealth -= damage;
    }
}
