/**
 * Top-left corner of a creature
 */
export class Location {
    constructor(public x: number, public y: number) {}

    moveUp(speed: number) {
        this.y -= speed;
    }

    moveDown(speed: number) {
        this.y += speed;
    }

    moveLeft(speed: number) {
        this.x -= speed;
    }

    moveRight(speed: number) {
        this.x += speed;
    }
}
