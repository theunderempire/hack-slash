import { TestBed, inject } from '@angular/core/testing';

import { CreatureService } from './creature.service';
import {Creature} from './creatures/creature';
import {Location} from './location';
import {Vector} from './import/vector';

describe('CreatureService', () => {
    let service;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [CreatureService]
        });
    });

    beforeEach(inject([CreatureService], (ss) => {
        service = ss;
    }));

    it('should be created', () => {
        expect(service).toBeTruthy();
        expect(service.getPlayer()).toEqual(
            new Creature(new Location(10, 10), new Vector(0, 1), 15, 2, 1)
        );
    });

    it('should add creature to queue and get creatures', () => {
        const creature = new Creature(new Location(0, 0), new Vector(0, 1), 50, .5, 2);
        let creatureList = service.getCreatures();

        expect(creatureList.length).toBe(1);

        service.addCreature(creature);
        creatureList = service.getCreatures();

        expect(creatureList.length).toBe(2);
    });

    it('should set player', () => {
        const player = new Creature(new Location(0, 0), new Vector(0, 1), 10, .5, 2);

        service.setPlayer(player);

        expect(service.getPlayer()).toBe(player);
    });
});
