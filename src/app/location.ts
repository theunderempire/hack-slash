export class Location {
    constructor(public x: number, public y: number) {}

    moveUp(speed: number) {
        this.y -= speed;
    }

    moveDown(speed: number) {
        this.y += speed;
    }
}
