import { TestBed, inject } from '@angular/core/testing';

import { MovementService } from './movement.service';
import {Location} from '../../map/location';
import {MapService} from '../../map/map.service';
import {CreatureService} from './creature.service';
import {Vector} from '../../../import/vector/vector';
import {CreatureFactory} from '../creature/factory/creature.factory';
import {MapObjectFactory} from '../service/map-object-factory';
import {EventQueueService} from '../../events/event-queue/event-queue.service';

describe('MovementService', () => {
    let player;
    let creatureFactory;
    let service;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                MovementService,
                {
                    provide: MapService, useValue: {
                        canvas: {height: 100, width: 100},
                        setCollisionObjects: function () {},
                        getCollisionCandidates: function () { return []; },
                        getCanvas: function () {return {height: 100, width: 100}; }
                    }
                }
            ]
        });

        creatureFactory = new CreatureFactory();
        player = creatureFactory.getPlayer(new Location(10, 10), new Vector(0, 1));
    });

    beforeEach(inject([MovementService], (ss) => {
        service = ss;
    }));

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should set event queue', () => {
        const eq = {};

        service.setEventQueue(eq);

        expect(service.eventQueue).toBe(eq);
    });

    it('should move full speed correctly', () => {
        const creatureService = TestBed.get(CreatureService);
        const getCreaturesSpy = spyOn(creatureService, 'getCreatures').and.returnValue([player]);

        service.startUp(player);
        service.moveCreatures();
        expect(player.getLocation().y).toBe(10 - player.getSpeed());
        service.stopUp(player);
        service.moveCreatures();
        expect(player.getLocation().y).toBe(10 - player.getSpeed());

        service.startDown(player);
        service.moveCreatures();
        expect(player.getLocation().y).toBe(10);
        service.stopDown(player);
        service.moveCreatures();
        expect(player.getLocation().y).toBe(10);

        service.startLeft(player);
        service.moveCreatures();
        expect(player.getLocation().x).toBe(10 - player.getSpeed());
        service.stopLeft(player);
        service.moveCreatures();
        expect(player.getLocation().x).toBe(10 - player.getSpeed());

        service.startRight(player);
        service.moveCreatures();
        expect(player.getLocation().x).toBe(10);
        service.stopRight(player);
        service.moveCreatures();
        expect(player.getLocation().x).toBe(10);

        expect(getCreaturesSpy).toHaveBeenCalledTimes(16);
    });

    it('should move as far as possible', () => {
        const xPos = 91;
        const yPos = 91;

        player = creatureFactory.getPlayer(new Location(xPos, yPos), new Vector(0, 1));
        const creatureService = TestBed.get(CreatureService);
        const getCreaturesSpy = spyOn(creatureService, 'getCreatures').and.returnValue([player]);

        service.startDown(player);
        service.moveCreatures();
        expect(player.getLocation().y).toBe(100 - player.getHalfSize());
        service.stopDown(player);

        service.startRight(player);
        service.moveCreatures();
        expect(player.getLocation().x).toBe(100 - player.getHalfSize());

        service.stopRight(player);
        expect(getCreaturesSpy).toHaveBeenCalledTimes(4);

        player.location = new Location(8, 8);

        player.startUp();
        service.moveCreatures();
        expect(player.location.y).toBe(player.getHalfSize());
        player.stopUp();

        player.startLeft();
        service.moveCreatures();
        expect(player.location.x).toBe(player.getHalfSize());
        player.stopLeft();
    });

    it('should update mouse position', () => {
        const newMousePosition = new Location(10, 10);

        expect(service.mousePosition).toEqual(new Location(100, 100));

        service.updateMousePosition(newMousePosition);

        expect(service.mousePosition).toEqual(new Location(10, 10));
    });

    it('should detect collision to up', () => {
        player.location = new Location(30, 30);

        const creatureServiceSpy = spyOn(TestBed.get(CreatureService), 'getCreatures')
            .and.returnValue([player]);
        const collisionCandidatesSpy = spyOn(TestBed.get(MapService), 'getCollisionCandidates')
            .and.returnValue([MapObjectFactory.getWall(new Location(30, 20), new Vector(0, -1))]);
        const creatureMoveSpy = spyOn(player, 'moveUp');
        const creatureReverseSpy = spyOn(player, 'moveDown');

        player.startUp();
        service.moveCreatures();
        player.stopUp();

        expect(creatureServiceSpy).toHaveBeenCalledTimes(2);
        expect(collisionCandidatesSpy).toHaveBeenCalledTimes(1);
        expect(creatureMoveSpy).toHaveBeenCalledTimes(1);
        expect(creatureReverseSpy).toHaveBeenCalledTimes(1);
    });

    it('should detect collision to down', () => {
        const creatureServiceSpy = spyOn(TestBed.get(CreatureService), 'getCreatures')
            .and.returnValue([player]);
        const collisionCandidatesSpy = spyOn(TestBed.get(MapService), 'getCollisionCandidates')
            .and.returnValue([MapObjectFactory.getWall(new Location(30, 20), new Vector(0, -1))]);
        const creatureMoveSpy = spyOn(player, 'moveDown');
        const creatureReverseSpy = spyOn(player, 'moveUp');

        player.startDown();
        service.moveCreatures();
        player.stopDown();

        expect(creatureServiceSpy).toHaveBeenCalledTimes(2);
        expect(collisionCandidatesSpy).toHaveBeenCalledTimes(1);
        expect(creatureMoveSpy).toHaveBeenCalledTimes(1);
        expect(creatureReverseSpy).toHaveBeenCalledTimes(1);
    });

    it('should detect collision to left', () => {
        player.location = new Location(30, 30);

        const creatureServiceSpy = spyOn(TestBed.get(CreatureService), 'getCreatures')
            .and.returnValue([player]);
        const collisionCandidatesSpy = spyOn(TestBed.get(MapService), 'getCollisionCandidates')
            .and.returnValue([MapObjectFactory.getWall(new Location(30, 20), new Vector(0, -1))]);
        const creatureMoveSpy = spyOn(player, 'moveLeft');
        const creatureReverseSpy = spyOn(player, 'moveRight');

        player.startLeft();
        service.moveCreatures();
        player.stopLeft();

        expect(creatureServiceSpy).toHaveBeenCalledTimes(2);
        expect(collisionCandidatesSpy).toHaveBeenCalledTimes(1);
        expect(creatureMoveSpy).toHaveBeenCalledTimes(1);
        expect(creatureReverseSpy).toHaveBeenCalledTimes(1);
    });

    it('should detect collision to right', () => {
        const creatureServiceSpy = spyOn(TestBed.get(CreatureService), 'getCreatures')
            .and.returnValue([player]);
        const collisionCandidatesSpy = spyOn(TestBed.get(MapService), 'getCollisionCandidates')
            .and.returnValue([MapObjectFactory.getWall(new Location(30, 20), new Vector(0, -1))]);
        const creatureMoveSpy = spyOn(player, 'moveRight');
        const creatureReverseSpy = spyOn(player, 'moveLeft');

        player.startRight();
        service.moveCreatures();
        player.stopRight();

        expect(creatureServiceSpy).toHaveBeenCalledTimes(2);
        expect(collisionCandidatesSpy).toHaveBeenCalledTimes(1);
        expect(creatureMoveSpy).toHaveBeenCalledTimes(1);
        expect(creatureReverseSpy).toHaveBeenCalledTimes(1);
    });
});
