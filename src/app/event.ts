import {Creature} from './creatures/creature';
import {EventType} from './event-type.enum';

export class Event {
    constructor(public target: Creature, public type: EventType, public action) {}
}
