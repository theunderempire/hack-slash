import {Injectable} from '@angular/core';
import {CanvasDrawerService} from '../../map/canvasDrawer/canvas-drawer.service';
import {Event} from '../events/event';
import {MovementService} from '../../creatures/movement.service';
import {MovementAction} from '../events/movement-action.enum';
import {DebugService} from '../../debug.service';
import {MovementEvent} from '../events/movement-event';
import {MousePositionUpdateEvent} from '../events/mouse-position-update-event';

@Injectable({
    providedIn: 'root'
})
export class EventQueueService {
    events: Event[];
    loop: number;

    // This will be the thing that determines the loops and when things get drawn etc
    constructor(
        private canvasDrawer: CanvasDrawerService,
        private debugService: DebugService,
        private movementService: MovementService,
    ) {
        this.events = [];
        this.movementService.setEventQueue(this);
    }

    init() {
        this.startLoop();
    }

    addEvent(event: Event) {
        this.events.push(event);
    }

    stopLoop() {
        clearInterval(this.loop);
    }

    private handleEvent(event: Event) {
        if (event instanceof MovementEvent) {
            this.handleMovementEvent(event);
        } else if (event instanceof MousePositionUpdateEvent) {
            this.handleMousePositionUpdateEvent(event);
        }
    }

    private handleMousePositionUpdateEvent(event: MousePositionUpdateEvent) {
        if (this.debugService.debugEnabled) {
            console.log('Executing event: ', event.constructor.name, event.position);
        }

        this.movementService.updateMousePosition(event.position);
    }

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

    private moveCreatures() {
        this.movementService.moveCreatures();
    }

    private processEvents() {
        while (this.events.length) {
            this.handleEvent(this.events.shift());
        }
    }

    private startLoop() {
        this.loop = window.setInterval(() => {
            this.processEvents();
            this.moveCreatures();
            this.canvasDrawer.draw();
        }, 1000 / 60);

        // setTimeout(() => {
        //     clearInterval(this.loop);
        // }, 1000);
    }
}
