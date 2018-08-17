import { TestBed, inject } from '@angular/core/testing';

import { MapService } from './map.service';

describe('MapService', () => {
    let service;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [MapService]
        });
    });

    beforeEach(inject([MapService], (ss) => {
        service = ss;
    }));

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should set canvas', () => {
        const canvas = document.createElement('canvas');

        service.setCanvas(canvas);

        expect(service.canvas).toBe(canvas);
    });
});
