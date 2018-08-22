import {MapObject} from '../map-object';
import {Location} from '../../map/location';
import {Vector} from '../../../import/vector/vector';

export class MapObjectFactory {
    static getWall(location: Location, facing: Vector): MapObject {
        return new MapObject(location, facing, 50, 1, false, false, []);
    }

    static getTile(location: Location, facing: Vector) {
        return new MapObject(location, facing, 10, 1, false, true, []);
    }
}
