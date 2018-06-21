import {Location} from '../location';

export class Creature {
    constructor(
        private location: Location,
        private size: number,
        private speed: 10
    ) {}

    draw(ctx: CanvasRenderingContext2D) {
        ctx.rect(this.location.x, this.location.y, this.size, this.size);
        ctx.fill();
    }

    moveUp(dist?: number) {
        const moveSpeed = dist ? dist : this.speed;

        this.location.moveUp(moveSpeed);
    }

    moveDown(dist?: number) {
        const moveSpeed = dist ? dist : this.speed;

        this.location.moveDown(moveSpeed);
    }
}
