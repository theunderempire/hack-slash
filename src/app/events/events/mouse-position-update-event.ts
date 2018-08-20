import {Creature} from '../../creatures/creature';
import {Event} from './event';
import {Location} from '../../map/location';

export class MousePositionUpdateEvent extends Event {
    constructor(public target: Creature, public position: Location) {
        super(target);
    }
}
