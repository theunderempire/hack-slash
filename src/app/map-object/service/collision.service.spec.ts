import { TestBed, inject } from '@angular/core/testing';

import { CollisionService } from './collision.service';
import {EventQueueService} from '../../events/event-queue/event-queue.service';

fdescribe('CollisionService', () => {
    let service;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [CollisionService]
        });
    });

    beforeEach(inject([EventQueueService], (ss) => {
        service = ss;
    }));

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should detect a MapObject collision', () => {
        // TODO
    });
});
