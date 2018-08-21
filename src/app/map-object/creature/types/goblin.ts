import {Creature} from '../creature';
import {Vector} from '../../../../import/vector/vector';
import {Location} from '../../../map/location';

export class Goblin extends Creature {
    constructor(location: Location, facing: Vector, id: number) {
        super(location, facing, 10, 3, id);
    }
}
