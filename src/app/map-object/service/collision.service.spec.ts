import { TestBed, inject } from '@angular/core/testing';

import { CollisionService } from './collision.service';

describe('CollisionService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CollisionService]
    });
  });

  it('should be created', inject([CollisionService], (service: CollisionService) => {
    expect(service).toBeTruthy();
  }));
});
