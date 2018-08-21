import {Event} from './event';
import {Creature} from '../../map-object/creature/creature';
import {MovementAction} from './movement-action.enum';

export class MovementEvent extends Event {
    constructor(public target: Creature, public action: MovementAction) {
        super(target);
    }
}
