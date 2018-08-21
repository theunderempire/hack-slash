import {Location} from '../map/location';

export class BoundingBox {
    constructor(protected location: Location, protected size) {}

    getLocation() {
        return this.location;
    }

    getSize() {
        return this.size;
    }
}
