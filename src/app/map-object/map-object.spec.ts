import {MapObject} from './map-object';
import {Location} from '../map/location';

let object;

describe('Map Object', () => {
    beforeEach(function () {
        object = new MapObject(
            new Location(10, 10),
            10,
            false,
        );
    });

    it('should create the object', () => {
        expect(object).toBeTruthy();
    });

    it('should return if the object is passable or not', () => {
        expect(object.getIsPassable()).toBe(false);

        const newObject = new MapObject(
            new Location(10, 10),
            10,
            true,
        );

        expect(newObject.getIsPassable()).toBe(true);
    });
});
