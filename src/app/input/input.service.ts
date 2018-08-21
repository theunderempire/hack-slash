import {Injectable} from '@angular/core';
import {KeyCodes} from './events/enums/key-codes.enum';
import {CreatureService} from '../map-object/creature/creature.service';
import {EventQueueService} from '../events/event-queue/event-queue.service';
import {MovementAction} from './events/enums/movement-action.enum';
import {MovementEvent} from './events/movement-event';
import {MousePositionUpdateEvent} from './events/mouse-position-update-event';
import {Location} from '../map/location';
import {MouseClickEvent} from './events/mouse-click-event';
import {MouseButtonTypes} from './events/enums/mouse-button-types.enum';

@Injectable({
    providedIn: 'root'
})
export class InputService {
    constructor(
        private creatureService: CreatureService,
        private eventQueue: EventQueueService
    ) {}

    handleMouseClickEvent(event: MouseEvent) {
        let buttonType;

        switch (event.button) {
            case 0:
                buttonType = MouseButtonTypes.LEFT_CLICK;
                break;
            case 1:
                buttonType = MouseButtonTypes.MIDDLE_CLICK;
                break;
            case 2:
                buttonType = MouseButtonTypes.RIGHT_CLICK;
                break;
        }

        this.eventQueue.addEvent(
            new MouseClickEvent(this.creatureService.getPlayer(), buttonType)
        );
    }

    handleMouseMoveEvent(event: MouseEvent) {
        const paddingFromEdge = 9;

        this.eventQueue.addEvent(
            new MousePositionUpdateEvent(
                this.creatureService.getPlayer(),
                new Location(event.clientX - paddingFromEdge, event.clientY - paddingFromEdge)
            )
        );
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
}
