import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { BuildingService } from './building.service';

describe('BuildingService', () => {
  let service: BuildingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BuildingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('returns all buildings', async () => {
    const buildings = await firstValueFrom(service.getBuildings());
    expect(buildings.length).toBeGreaterThan(0);
    expect(buildings[0].id).toBeTruthy();
  });

  it('returns building by id when it exists', async () => {
    const buildings = await firstValueFrom(service.getBuildings());
    const existingId = buildings[0].id;

    const building = await firstValueFrom(service.getBuildingById(existingId));
    expect(building).toBeDefined();
    expect(building?.id).toBe(existingId);
  });

  it('returns undefined when building id does not exist', async () => {
    const building = await firstValueFrom(service.getBuildingById('not-existing-id'));
    expect(building).toBeUndefined();
  });
});
