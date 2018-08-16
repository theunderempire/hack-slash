import {Creature} from './creatures/creature';
import {EventType} from './event-type.enum';
import {MovementAction} from './movement-action.enum';

export class Event {
    constructor(public target: Creature, public type: EventType, public action: MovementAction) {}
}
