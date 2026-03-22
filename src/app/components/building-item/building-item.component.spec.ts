import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { BuildingItemComponent } from './building-item.component';

describe('BuildingItemComponent', () => {
  const buildingMock = {
    id: '30-st-mary-axe',
    address: '30 St Mary Axe, London',
    description: 'Sample description for card',
    currentNicknames: ['alpha'],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuildingItemComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(BuildingItemComponent);
    fixture.componentRef.setInput('building', buildingMock);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders building address and description snippet', () => {
    const fixture = TestBed.createComponent(BuildingItemComponent);
    fixture.componentRef.setInput('building', buildingMock);
    fixture.detectChanges();

    const subtitle = fixture.debugElement.query(By.css('mat-card-subtitle')).nativeElement as HTMLElement;
    const description = fixture.debugElement.query(By.css('.description-text')).nativeElement as HTMLElement;
    expect(subtitle.textContent).toContain('30 St Mary Axe, London');
    expect(description.textContent).toContain('Sample description for card');
  });
});
