import {Injectable} from '@angular/core';
import {PlayerService} from '../creatures/player.service';
import {MapService} from '../map.service';

@Injectable({
    providedIn: 'root'
})
export class CanvasDrawerService {
    private drawInterval: number;
    private canvas: HTMLCanvasElement;
    private ctx: CanvasRenderingContext2D;

    constructor(
        private mapService: MapService,
        private playerService: PlayerService
    ) {}

    private clearCanvas() {
        if (this.ctx) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    private draw() {
        this.ctx.canvas.width = window.innerWidth;

        if (this.ctx) {
            this.clearCanvas();
            this.drawPlayer();
        }
    }

    private drawPlayer() {
        this.playerService.player.draw(this.ctx);
    }

    getCanvasHeight() {
        return this.ctx.canvas.height;
    }

    setCanvas(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        this.ctx = this.canvas.getContext('2d');
        this.mapService.setCanvas(canvas);
    }

    startDraw() {
        this.drawInterval = setInterval(() => {
            this.draw();
        }, 1000 / 60);
    }

    stopDraw() {
        clearInterval(this.drawInterval);
    }
}
