import {Injectable} from '@angular/core';
import {KeyCodes} from './key-codes.enum';
import {CreatureService} from '../map-object/creature/creature.service';
import {EventQueueService} from '../events/event-queue/event-queue.service';
import {MovementAction} from '../events/events/movement-action.enum';
import {MovementEvent} from '../events/events/movement-event';
import {MousePositionUpdateEvent} from '../events/events/mouse-position-update-event';
import {Location} from '../map/location';

@Injectable({
    providedIn: 'root'
})
export class InputService {
    constructor(
        private creatureService: CreatureService,
        private eventQueue: EventQueueService
    ) {}

    handleKeyUpEvent(event: KeyboardEvent) {
        let playerEvent;
        const player = this.creatureService.getPlayer();

        switch (event.code) {
            case KeyCodes.MOVE_UP:
                playerEvent = new MovementEvent(player, MovementAction.END_MOVE_UP);
                break;
            case KeyCodes.MOVE_DOWN:
                playerEvent = new MovementEvent(player, MovementAction.END_MOVE_DOWN);
                break;
            case KeyCodes.MOVE_LEFT:
                playerEvent = new MovementEvent(player, MovementAction.END_MOVE_LEFT);
                break;
            case KeyCodes.MOVE_RIGHT:
                playerEvent = new MovementEvent(player, MovementAction.END_MOVE_RIGHT);
                break;
            default:
                playerEvent = new MovementEvent(player, MovementAction.NONE);
                break;
        }

        this.eventQueue.addEvent(playerEvent);
    }

    handleKeyDownEvent(event: KeyboardEvent) {
        let playerEvent;
        const player = this.creatureService.getPlayer();

        switch (event.code) {
            case KeyCodes.MOVE_UP:
                playerEvent = new MovementEvent(player, MovementAction.START_MOVE_UP);
                break;
            case KeyCodes.MOVE_DOWN:
                playerEvent = new MovementEvent(player, MovementAction.START_MOVE_DOWN);
                break;
            case KeyCodes.MOVE_LEFT:
                playerEvent = new MovementEvent(player, MovementAction.START_MOVE_LEFT);
                break;
            case KeyCodes.MOVE_RIGHT:
                playerEvent = new MovementEvent(player, MovementAction.START_MOVE_RIGHT);
                break;
            default:
                playerEvent = new MovementEvent(player, MovementAction.NONE);
                break;
        }

        this.eventQueue.addEvent(playerEvent);
    }

    handleMouseMoveEvent(event: MouseEvent) {
        const paddingFromEdge = 9;
        const player = this.creatureService.getPlayer();

        this.eventQueue.addEvent(
            new MousePositionUpdateEvent(player, new Location(event.clientX - paddingFromEdge, event.clientY - paddingFromEdge))
        );
    }
}
