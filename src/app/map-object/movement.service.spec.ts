import { TestBed, inject } from '@angular/core/testing';

import { MovementService } from './movement.service';
import {Creature} from './creature/creature';
import {Location} from '../map/location';
import {MapService} from '../map/map.service';
import {CreatureService} from './creature/creature.service';
import {Vector} from '../../import/vector/vector';

describe('MovementService', () => {
    let creature;
    let service;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                MovementService,
                {provide: MapService, useValue: {
                    canvas: {height: 100, width: 100},
                        setCollisionObjects: function () {},
                        getCollisionCandidates: function () { return []; }
                }}
            ]
        });

        creature = new Creature(new Location(10, 10), new Vector(0, 1), 10, 1, 1);
    });

    beforeEach(inject([MovementService], (ss) => {
        service = ss;
    }));

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should move full speed correctly', () => {
        const creatureService = TestBed.get(CreatureService);
        const getCreaturesSpy = spyOn(creatureService, 'getCreatures').and.returnValue([creature]);

        service.startUp(creature);
        service.moveCreatures();
        expect(creature.getLocation().y).toBe(9);
        service.stopUp(creature);
        service.moveCreatures();
        expect(creature.getLocation().y).toBe(9);

        service.startDown(creature);
        service.moveCreatures();
        expect(creature.getLocation().y).toBe(10);
        service.stopDown(creature);
        service.moveCreatures();
        expect(creature.getLocation().y).toBe(10);

        service.startLeft(creature);
        service.moveCreatures();
        expect(creature.getLocation().x).toBe(9);
        service.stopLeft(creature);
        service.moveCreatures();
        expect(creature.getLocation().x).toBe(9);

        service.startRight(creature);
        service.moveCreatures();
        expect(creature.getLocation().x).toBe(10);
        service.stopRight(creature);
        service.moveCreatures();
        expect(creature.getLocation().x).toBe(10);

        expect(getCreaturesSpy).toHaveBeenCalledTimes(16);
    });

    it('should move as far as possible', () => {
        creature = new Creature(new Location(89, 89), new Vector(0, 1), 10, 10, 1);
        const creatureService = TestBed.get(CreatureService);
        const getCreaturesSpy = spyOn(creatureService, 'getCreatures').and.returnValue([creature]);

        service.startDown(creature);
        service.moveCreatures();
        expect(creature.getLocation().y).toBe(95);
        service.stopDown(creature);

        service.startRight(creature);
        service.moveCreatures();
        expect(creature.getLocation().x).toBe(95);

        service.stopRight(creature);
        expect(getCreaturesSpy).toHaveBeenCalledTimes(4);

        creature.location = new Location(10, 10);

        creature.startUp();
        service.moveCreatures();
        expect(creature.location.y).toBe(5);
        creature.stopUp();

        creature.startLeft();
        service.moveCreatures();
        expect(creature.location.x).toBe(5);
        creature.stopLeft();
    });

    it('should update mouse position', () => {
        const newMousePosition = new Location(10, 10);

        expect(service.mousePosition).toEqual(new Location(100, 100));

        service.updateMousePosition(newMousePosition);

        expect(service.mousePosition).toEqual(new Location(10, 10));
    });
});
