import { Injectable } from '@angular/core';
import {MapService} from '../map.service';
import {Creature} from './creature';
import {EventQueueService} from '../event-queue.service';
import {CreatureService} from '../creature.service';
import {Direction} from '../direction.enum';

@Injectable({
    providedIn: 'root'
})
export class MovementService {
    private eventQueue: EventQueueService;

    constructor(
        private creatureService: CreatureService,
        private mapService: MapService
    ) {}

    private moveCreature(creature: Creature) {
        const directions = creature.getMovementDirections();

        if (directions[Direction.UP]) {
            this.moveUp(creature);
        }

        if (directions[Direction.DOWN]) {
            this.moveDown(creature);
        }

        if (directions[Direction.LEFT]) {
            this.moveLeft(creature);
        }

        if (directions[Direction.RIGHT]) {
            this.moveRight(creature);
        }
    }

    private moveUp(creature: Creature) {
        const distFromTopEdge = creature.getLocation().y;

        if (creature.getLocation().y - creature.getSpeed() >= 0) {
            creature.moveUp();
        } else if (distFromTopEdge > 0) {
            creature.moveUp(distFromTopEdge);
        }
    }

    private moveDown(creature: Creature) {
        const canvasHeight = this.mapService.canvas.height;
        const creatureSize = creature.getSize();
        const creatureLocation = creature.getLocation();
        const distFromBottomEdge = canvasHeight - (creatureLocation.y + creatureSize);

        if (creatureLocation.y + creatureSize + creature.getSpeed() < canvasHeight) {
            creature.moveDown();
        } else if (distFromBottomEdge > 0) {
            creature.moveDown(distFromBottomEdge);
        }
    }

    private moveLeft(creature: Creature) {
        const distFromLeftEdge = creature.getLocation().x;

        if (creature.getLocation().x - creature.getSpeed() >= 0) {
            creature.moveLeft();
        } else if (distFromLeftEdge > 0) {
            creature.moveLeft(distFromLeftEdge);
        }
    }

    private moveRight(creature: Creature) {
        const canvasWidth = this.mapService.canvas.width;
        const creatureSize = creature.getSize();
        const creatureLocation = creature.getLocation();
        const distFromRightEdge = canvasWidth - (creatureLocation.x + creatureSize);

        if (creatureLocation.x + creatureSize + creature.getSpeed() < canvasWidth) {
            creature.moveRight();
        } else if (distFromRightEdge > 0) {
            creature.moveRight(distFromRightEdge);
        }
    }

    moveCreatures() {
        const creatures = this.creatureService.getCreatures();

        for (const creature of creatures) {
            this.moveCreature(creature);
        }
    }

    setEventQueue(eq: EventQueueService) {
        this.eventQueue = eq;
    }

    startUp(creature: Creature) {
        creature.startUp();
    }

    startDown(creature: Creature) {
        creature.startDown();
    }

    startLeft(creature: Creature) {
        creature.startLeft();
    }

    startRight(creature: Creature) {
        creature.startRight();
    }

    stopUp(creature: Creature) {
        creature.stopUp();
    }

    stopDown(creature: Creature) {
        creature.stopDown();
    }

    stopLeft(creature: Creature) {
        creature.stopLeft();
    }

    stopRight(creature: Creature) {
        creature.stopRight();
    }
}
