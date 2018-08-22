import {Injectable} from '@angular/core';
import {MapService} from '../map.service';
import {CreatureService} from '../../map-object/handlers/creature.service';

@Injectable({
    providedIn: 'root'
})
export class CanvasDrawerService {
    private canvas: HTMLCanvasElement;
    private ctx: CanvasRenderingContext2D;

    constructor(
        private mapService: MapService,
        private creatureService: CreatureService
    ) {}

    private clearCanvas() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    private drawCreatures() {
        const creatures = this.creatureService.getCreatures();

        if (creatures) {
            for (const creature of creatures) {
                creature.draw(this.ctx);
            }
        }
    }

    private drawMapObjects() {
        const mapObjects = this.mapService.getMapObjects();

        if (mapObjects) {
            for (const object of mapObjects) {
                object.draw(this.ctx);
            }
        }
    }

    draw() {
        if (this.ctx) {
            // this.ctx.canvas.width = window.innerWidth;
            this.clearCanvas();
            this.drawMapObjects();
            this.drawCreatures();
        } else {
            console.error('err: no canvas to draw to');
        }
    }

    getCanvasHeight() {
        return this.ctx.canvas.height;
    }

    setCanvas(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        this.ctx = this.canvas.getContext('2d');
        this.mapService.setCanvas(canvas);
        this.ctx.canvas.width = 1400;
        this.ctx.canvas.height = 650;
    }
}
