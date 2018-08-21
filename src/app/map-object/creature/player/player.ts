import {Creature} from '../creature';
import {Location} from '../../../map/location';
import {Vector} from '../../../../import/vector/vector';

export class Player extends Creature {
    constructor(location: Location, facing: Vector) {
        super(location, facing, 15, 2, 1);
    }
}
