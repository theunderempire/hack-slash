import { Injectable } from '@angular/core';
import {MapService} from '../../map/map.service';
import {Creature} from '../creature/creature';
import {EventQueueService} from '../../events/event-queue/event-queue.service';
import {CreatureService} from './creature.service';
import {Direction} from '../../map/direction.enum';
import {Vector} from '../../../import/vector/vector';
import {Location} from '../../map/location';
import {Player} from '../creature/player/player';
import {CollisionService} from '../service/collision.service';

@Injectable({
    providedIn: 'root'
})
export class MovementService {
    private eventQueue: EventQueueService;
    private mousePosition: Location;

    /**
     * The service that handles the movement of creatures
     * @param creatureService
     * @param mapService
     */
    constructor(
        private creatureService: CreatureService,
        private mapService: MapService
    ) {
        this.mousePosition = new Location(100, 100);
    }

    /**
     * Move, detects collisions, and updates facings for each creature
     */
    moveCreatures() {
        const creatures = this.creatureService.getCreatures();

        for (const creature of creatures) {
            this.moveCreature(creature);
            this.checkForCreatureCollision(creature);
            this.updateCreatureFacing(creature);
        }
    }

    /**
     * Sets the reference to the EventQueueService
     * @param eq
     */
    setEventQueue(eq: EventQueueService) {
        this.eventQueue = eq;
    }

    /**
     * Enables the creature to move down
     * @param creature
     */
    startDown(creature: Creature) {
        creature.startDown();
    }

    /**
     * Enables the creature to move left
     * @param creature
     */
    startLeft(creature: Creature) {
        creature.startLeft();
    }

    /**
     * Enables the creature to move right
     * @param creature
     */
    startRight(creature: Creature) {
        creature.startRight();
    }

    /**
     * Enables the creature to move up
     * @param creature
     */
    startUp(creature: Creature) {
        creature.startUp();
    }

    /**
     * Disables the creature from moving down
     * @param creature
     */
    stopDown(creature: Creature) {
        creature.stopDown();
    }

    /**
     * Disables the creature from moving left
     * @param creature
     */
    stopLeft(creature: Creature) {
        creature.stopLeft();
    }

    /**
     * Disables the creature from moving right
     * @param creature
     */
    stopRight(creature: Creature) {
        creature.stopRight();
    }

    /**
     * Disables the creature from moving up
     * @param creature
     */
    stopUp(creature: Creature) {
        creature.stopUp();
    }

    /**
     * Updates the stored mouse position
     * @param position
     */
    updateMousePosition(position: Location) {
        this.mousePosition = position;
    }

    /**
     * Updates the facing of the passed creature
     * @param creature
     */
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

    /**
     * Checks for collision of passed creature with other objects, if collides, stops movement
     * @param creature
     */
    private checkForCreatureCollision(creature: Creature) {
        if (this.detectCollisionForCreature(creature)) {
            this.reverseCreature(creature);
        }
    }

    /**
     * Detects if the passed creature collides with anything
     * @param creature
     */
    private detectCollisionForCreature(creature: Creature): boolean {
        this.mapService.setCollisionObjects(this.creatureService.getCreatures());
        const candidates = this.mapService.getCollisionCandidates(creature);

        for (const candidate of candidates) {
            if (CollisionService.detectCollision(creature, candidate)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Moves a creature in all directions it is enabled to move
     * @param creature
     */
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

    /**
     * Moves the passed creature up by it's speed value or the maximum distance it can move from the edge
     * @param creature
     */
    private moveUp(creature: Creature) {
        const halfSize = creature.getHalfSize();
        const distFromTopEdge = creature.getLocation().y - halfSize;

        if (creature.getLocation().y - halfSize - creature.getSpeed() >= 0) {
            creature.moveUp();
        } else if (distFromTopEdge > 0) {
            creature.moveUp(distFromTopEdge);
        }
    }

    /**
     * Moves the passed creature down by it's speed value or the maximum distance it can move from the edge
     * @param creature
     */
    private moveDown(creature: Creature) {
        const canvasHeight = this.mapService.getCanvas().height;
        const creatureHalfSize = creature.getHalfSize();
        const creatureLocation = creature.getLocation();
        const distFromBottomEdge = canvasHeight - (creatureLocation.y + creatureHalfSize);

        if (creatureLocation.y + creatureHalfSize + creature.getSpeed() < canvasHeight) {
            creature.moveDown();
        } else if (distFromBottomEdge > 0) {
            creature.moveDown(distFromBottomEdge);
        }
    }

    /**
     * Moves the passed creature left by it's speed value or the maximum distance it can move from the edge
     * @param creature
     */
    private moveLeft(creature: Creature) {
        const halfSize = creature.getHalfSize();
        const distFromLeftEdge = creature.getLocation().x - halfSize;

        if (creature.getLocation().x - halfSize - creature.getSpeed() >= 0) {
            creature.moveLeft();
        } else if (distFromLeftEdge > 0) {
            creature.moveLeft(distFromLeftEdge);
        }
    }

    /**
     * Moves the passed creature right by it's speed value or the maximum distance it can move from the edge
     * @param creature
     */
    private moveRight(creature: Creature) {
        const canvasWidth = this.mapService.getCanvas().width;
        const creatureSize = creature.getHalfSize();
        const creatureLocation = creature.getLocation();
        const distFromRightEdge = canvasWidth - (creatureLocation.x + creatureSize);

        if (creatureLocation.x + creatureSize + creature.getSpeed() < canvasWidth) {
            creature.moveRight();
        } else if (distFromRightEdge > 0) {
            creature.moveRight(distFromRightEdge);
        }
    }

    /**
     * Moves the passed creature in the opposite directions it is currently enabled to move, invalidating it's previous move turn
     * @param creature
     */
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
}
