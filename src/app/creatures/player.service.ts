import { Injectable } from '@angular/core';

import {Creature} from './creature';
import {Location} from '../location';
import {MapService} from '../map.service';

@Injectable({
    providedIn: 'root'
})
export class PlayerService {
    player: Creature;

    constructor(private mapService: MapService) {
        this.player = new Creature(
            new Location(0, 460),
            10,
            10
        );
    }

    moveUp() {
        if (this.player.location.y - this.player.speed >= 0) {
            this.player.moveUp();
        }
    }

    moveDown() {
        const canvasHeight = this.mapService.canvas.height;
        const playerSize = this.player.size;
        const playerLocation = this.player.location;
        const distFromBottomEdge = canvasHeight - (playerLocation.y + playerSize);

        if (playerLocation.y + playerSize + this.player.speed < canvasHeight) {
            this.player.moveDown();
        } else if (distFromBottomEdge > 0) {
            this.player.moveDown(distFromBottomEdge);
        }
    }
}
