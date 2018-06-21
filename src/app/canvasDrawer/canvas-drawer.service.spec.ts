import { TestBed, inject } from '@angular/core/testing';

import { CanvasDrawerService } from './canvas-drawer.service';

describe('CanvasDrawerService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CanvasDrawerService]
    });
  });

  it('should be created', inject([CanvasDrawerService], (service: CanvasDrawerService) => {
    expect(service).toBeTruthy();
  }));
});
