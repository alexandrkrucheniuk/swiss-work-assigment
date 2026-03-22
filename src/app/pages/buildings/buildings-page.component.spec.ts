import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { provideRouter } from '@angular/router';
import { BuildingService } from '../../services/building/building.service';
import { BuildingsPageComponent } from './buildings-page.component';

describe('BuildingsPageComponent', () => {
  const buildingsMock = [
    {
      id: '30-st-mary-axe',
      address: '30 St Mary Axe, London',
      description: 'Sample description',
      currentNicknames: ['alpha'],
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuildingsPageComponent],
      providers: [
        provideRouter([]),
        {
          provide: BuildingService,
          useValue: {
            getBuildings: () => of(buildingsMock),
          },
        },
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(BuildingsPageComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('loads buildings on init', () => {
    const fixture = TestBed.createComponent(BuildingsPageComponent);
    fixture.detectChanges();

    const buildings = fixture.componentInstance.buildings();
    expect(buildings).toBeDefined();
    expect(buildings!.length).toBe(1);
    expect(buildings![0].id).toBe('30-st-mary-axe');
  });
});
