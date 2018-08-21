import { Injectable } from '@angular/core';
import {MapService} from '../../map/map.service';
import {Creature} from '../creature/creature';
import {EventQueueService} from '../../events/event-queue/event-queue.service';
import {CreatureService} from '../creature/creature.service';
import {Direction} from '../../map/direction.enum';
import {Vector} from '../../../import/vector/vector';
import {Location} from '../../map/location';
import {MapObject} from '../map-object';
import {Player} from '../creature/player/player';

@Injectable({
    providedIn: 'root'
})
export class MovementService {
    private eventQueue: EventQueueService;
    private mousePosition: Location;

    constructor(
        private creatureService: CreatureService,
        private mapService: MapService
    ) {
        this.mousePosition = new Location(100, 100);
    }

    private detectCollision(creature: Creature, candidate: MapObject): boolean {
        let result = false;

        if (creature !== candidate) {
            const candidateBox = candidate.getBoundingBox();
            const candidateLocation = candidateBox.getLocation();
            const candidateSize = candidateBox.getSize();
            const creatureBox = creature.getBoundingBox();
            const creatureLocation = creatureBox.getLocation();
            const creatureSize = creatureBox.getSize();
            
            result = creatureLocation.x <= candidateLocation.x + candidateSize &&
                creatureLocation.x + creatureSize >= candidateLocation.x &&
                creatureLocation.y <= candidateLocation.y + candidateSize &&
                creatureLocation.y + creatureSize >= candidateLocation.y;
        }

        return result;
    }

    private detectCollisionForCreature(creature: Creature) {
        this.mapService.setCollisionObjects(this.creatureService.getCreatures());
        const candidates = this.mapService.getCollisionCandidates(creature);

        for (const candidate of candidates) {
            if (this.detectCollision(creature, candidate)) {
                this.reverseCreature(creature);
            }
        }
    }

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
        const halfSize = creature.getHalfSize();
        const distFromTopEdge = creature.getLocation().y - halfSize;

        if (creature.getLocation().y - halfSize - creature.getSpeed() >= 0) {
            creature.moveUp();
        } else if (distFromTopEdge > 0) {
            creature.moveUp(distFromTopEdge);
        }
    }

    private moveDown(creature: Creature) {
        const canvasHeight = this.mapService.canvas.height;
        const creatureHalfSize = creature.getHalfSize();
        const creatureLocation = creature.getLocation();
        const distFromBottomEdge = canvasHeight - (creatureLocation.y + creatureHalfSize);

        if (creatureLocation.y + creatureHalfSize + creature.getSpeed() < canvasHeight) {
            creature.moveDown();
        } else if (distFromBottomEdge > 0) {
            creature.moveDown(distFromBottomEdge);
        }
    }

    private moveLeft(creature: Creature) {
        const halfSize = creature.getHalfSize();
        const distFromLeftEdge = creature.getLocation().x - halfSize;

        if (creature.getLocation().x - halfSize - creature.getSpeed() >= 0) {
            creature.moveLeft();
        } else if (distFromLeftEdge > 0) {
            creature.moveLeft(distFromLeftEdge);
        }
    }

    private moveRight(creature: Creature) {
        const canvasWidth = this.mapService.canvas.width;
        const creatureSize = creature.getHalfSize();
        const creatureLocation = creature.getLocation();
        const distFromRightEdge = canvasWidth - (creatureLocation.x + creatureSize);

        if (creatureLocation.x + creatureSize + creature.getSpeed() < canvasWidth) {
            creature.moveRight();
        } else if (distFromRightEdge > 0) {
            creature.moveRight(distFromRightEdge);
        }
    }

    private reverseCreature(creature: Creature) {
        const directions = creature.getMovementDirections();

        if (directions[Direction.UP]) {
            this.moveDown(creature);
        }

        if (directions[Direction.DOWN]) {
            this.moveUp(creature);
        }

        if (directions[Direction.LEFT]) {
            this.moveRight(creature);
        }

        if (directions[Direction.RIGHT]) {
            this.moveLeft(creature);
        }
    }

    moveCreatures() {
        const creatures = this.creatureService.getCreatures();

        for (const creature of creatures) {
            this.moveCreature(creature);
            this.detectCollisionForCreature(creature);
            this.updateCreatureFacing(creature);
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

    updateMousePosition(position: Location) {
        this.mousePosition = position;
    }

    updateCreatureFacing(creature: Creature) {
        const creatureLocation = creature.getLocation();

        if (creature instanceof Player) {
            creature.setFacing(new Vector(
                this.mousePosition.x - creatureLocation.x,
                this.mousePosition.y - creatureLocation.y
            ));
        } else {
            // Do something else
        }
    }
}
