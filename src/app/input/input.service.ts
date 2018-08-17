import {Injectable} from '@angular/core';
import {MovementService} from '../creatures/movement.service';
import {KeyCodes} from '../key-codes.enum';
import {CreatureService} from '../creature.service';
import {EventQueueService} from '../event-queue.service';
import {Event} from '../event';
import {EventType} from '../event-type.enum';
import {MovementAction} from '../movement-action.enum';

@Injectable({
    providedIn: 'root'
})
export class InputService {

    constructor(
        private creatureService: CreatureService,
        private eventQueue: EventQueueService,
        private movementService: MovementService
    ) {}

    handleKeyUpEvent(event: KeyboardEvent) {
        let playerEvent;
        const player = this.creatureService.getPlayer();

        console.log(event);

        switch (event.code) {
            case KeyCodes.MOVE_UP:
                playerEvent = new Event(player, EventType.MOVEMENT, MovementAction.END_MOVE_UP);
                break;
            case KeyCodes.MOVE_DOWN:
                playerEvent = new Event(player, EventType.MOVEMENT, MovementAction.END_MOVE_DOWN);
                break;
            case KeyCodes.MOVE_LEFT:
                playerEvent = new Event(player, EventType.MOVEMENT, MovementAction.END_MOVE_LEFT);
                break;
            case KeyCodes.MOVE_RIGHT:
                playerEvent = new Event(player, EventType.MOVEMENT, MovementAction.END_MOVE_RIGHT);
                break;
            default:
                playerEvent = new Event(player, EventType.NONE, MovementAction.NONE);
                break;
        }

        this.eventQueue.addEvent(playerEvent);
    }

    handleKeyDownEvent(event: KeyboardEvent) {
        let playerEvent;
        const player = this.creatureService.getPlayer();

        switch (event.code) {
            case KeyCodes.MOVE_UP:
                playerEvent = new Event(player, EventType.MOVEMENT, MovementAction.START_MOVE_UP);
                break;
            case KeyCodes.MOVE_DOWN:
                playerEvent = new Event(player, EventType.MOVEMENT, MovementAction.START_MOVE_DOWN);
                break;
            case KeyCodes.MOVE_LEFT:
                playerEvent = new Event(player, EventType.MOVEMENT, MovementAction.START_MOVE_LEFT);
                break;
            case KeyCodes.MOVE_RIGHT:
                playerEvent = new Event(player, EventType.MOVEMENT, MovementAction.START_MOVE_RIGHT);
                break;
            default:
                playerEvent = new Event(player, EventType.NONE, MovementAction.NONE);
                break;
        }

        this.eventQueue.addEvent(playerEvent);
    }
}
