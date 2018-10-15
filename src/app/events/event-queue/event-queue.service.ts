import {Injectable} from '@angular/core';
import {CanvasDrawerService} from '../../map/canvasDrawer/canvas-drawer.service';
import {Event} from '../../input/events/event';
import {MovementService} from '../../map-object/handlers/movement.service';
import {MovementAction} from '../../input/events/enums/movement-action.enum';
import {DebugService} from '../../services/debug.service';
import {MovementEvent} from '../../input/events/movement-event';
import {MousePositionUpdateEvent} from '../../input/events/mouse-position-update-event';
import {MouseClickEvent} from '../../input/events/mouse-click-event';
import {CombatService} from '../../map-object/handlers/combat.service';
import {AttackEvent} from '../attack-event';
import {MapService} from '../../map/map.service';
import {MapObject} from '../../map-object/map-object';
import { CreatureService } from '../../map-object/handlers/creature.service';

@Injectable({
    providedIn: 'root'
})
export class EventQueueService {
    events: Event[];
    loop: number;

    /**
     * Handles all events that are created throughout the execution of the application
     * @param canvasDrawer
     * @param combatService
     * @param debugService
     * @param mapService
     * @param movementService
     */
    constructor(
        private canvasDrawer: CanvasDrawerService,
        private combatService: CombatService,
        private creatureService: CreatureService,
        private debugService: DebugService,
        private mapService: MapService,
        private movementService: MovementService,
    ) {
        this.events = [];
    }

    /**
     * Adds an event to the queue
     * @param event
     */
    addEvent(event: Event) {
        this.events.push(event);
    }

    /**
     * Initialization function
     */
    init() {
        this.startLoop();
    }

    /**
     * Stops the event processing loop
     */
    stopLoop() {
        clearInterval(this.loop);
    }

    /**
     * Removes all HitBoxes from the MapService
     */
    private clearHitBoxes() {
        this.mapService.clearHitBoxes();
    }

    /**
     * Calls the CombatService to detect if a hit occurs
     */
    private detectHits() {
        this.combatService.detectHits();
    }

    /**
     * Handles an attack event
     * @param event
     */
    private handleAttackEvent(event: AttackEvent) {
        this.initAttack(event.target);
    }

    /**
     * Handles the various types of events
     * @param event
     */
    private handleEvent(event: Event) {
        if (event instanceof AttackEvent) {
            this.handleAttackEvent(event);
        } else if (event instanceof MovementEvent) {
            this.handleMovementEvent(event);
        } else if (event instanceof MousePositionUpdateEvent) {
            this.handleMousePositionUpdateEvent(event);
        } else if (event instanceof MouseClickEvent) {
            this.handleMouseClickEvent(event);
        }
    }

    /**
     * Handles a MouseClickEvent
     * @param event
     */
    private handleMouseClickEvent(event: MouseClickEvent) {
        if (this.debugService.debugEnabled) {
            console.log('Executing event: ', event.constructor.name, event.button);
        }

        this.initAttack(event.target);
    }

    /**
     * Handles a MousePositionUpdateEvent
     * @param event
     */
    private handleMousePositionUpdateEvent(event: MousePositionUpdateEvent) {
        if (this.debugService.debugEnabled) {
            console.log('Executing event: ', event.constructor.name, event.position);
        }

        this.movementService.updateMousePosition(event.position);
    }

    /**
     * Handles a MovementEvent
     * @param event
     */
    private handleMovementEvent(event: MovementEvent) {
        if (this.debugService.debugEnabled) {
            console.log('Executing event: ', event.constructor.name, event.action);
        }

        switch (event.action) {
            case MovementAction.END_MOVE_UP:
                this.movementService.stopUp(event.target);
                break;
            case MovementAction.END_MOVE_DOWN:
                this.movementService.stopDown(event.target);
                break;
            case MovementAction.END_MOVE_LEFT:
                this.movementService.stopLeft(event.target);
                break;
            case MovementAction.END_MOVE_RIGHT:
                this.movementService.stopRight(event.target);
                break;
            case MovementAction.START_MOVE_UP:
                this.movementService.startUp(event.target);
                break;
            case MovementAction.START_MOVE_DOWN:
                this.movementService.startDown(event.target);
                break;
            case MovementAction.START_MOVE_LEFT:
                this.movementService.startLeft(event.target);
                break;
            case MovementAction.START_MOVE_RIGHT:
                this.movementService.startRight(event.target);
                break;
        }
    }

    /**
     * Initiates an attack from a MapObject
     * @param attacker
     */
    private initAttack(attacker: MapObject) {
        this.combatService.initAttack(attacker);
    }

    /**
     * Updates the creatures' positions
     */
    private moveCreatures() {
        this.movementService.moveCreatures(this.creatureService.getCreatures());
    }

    /**
     * Processes any events in the queue
     */
    private processEvents() {
        while (this.events.length) {
            this.handleEvent(this.events.shift());
        }
    }

    /**
     * Begins the event processing loop
     */
    private startLoop() {
        this.clearHitBoxes();
        this.processEvents();
        this.detectHits();
        this.moveCreatures();
        this.canvasDrawer.draw();

        requestAnimationFrame(this.startLoop.bind(this));
    }
}
