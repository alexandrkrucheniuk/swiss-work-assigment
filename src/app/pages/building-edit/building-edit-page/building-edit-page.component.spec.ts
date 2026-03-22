import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { By } from '@angular/platform-browser';
import { BuildingService } from '../../../services/building/building.service';
import { BuildingEditPageComponent } from './building-edit-page.component';

describe('BuildingEditPageComponent', () => {
  const buildingMock = {
    id: '30-st-mary-axe',
    address: '30 St Mary Axe, London',
    description: 'Sample description',
    currentNicknames: ['alpha'],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuildingEditPageComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => '30-st-mary-axe',
              },
            },
          },
        },
        {
          provide: BuildingService,
          useValue: {
            getBuildingById: () => of(buildingMock),
          },
        },
      ],
    }).compileComponents();
  });

  it('loads building data into form on init', () => {
    const fixture = TestBed.createComponent(BuildingEditPageComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance.buildingModel().id).toBe('30-st-mary-axe');
    expect(fixture.componentInstance.buildingForm.address().value()).toBe(buildingMock.address);
    expect(fixture.componentInstance.buildingForm.description().value()).toBe(buildingMock.description);
    expect(fixture.componentInstance.buildingForm.currentNicknames().value()).toEqual(buildingMock.currentNicknames);
  });

  it('disables Save button when nicknames are invalid', () => {
    const fixture = TestBed.createComponent(BuildingEditPageComponent);
    fixture.detectChanges();

    fixture.componentInstance.onNicknamesValidityUpdate(false);
    fixture.detectChanges();

    const saveButton = fixture.debugElement.query(By.css('button[mat-raised-button]')).nativeElement as HTMLButtonElement;
    expect(saveButton.disabled).toBe(true);
  });

  it('enables Save button when form and nicknames are valid', () => {
    const fixture = TestBed.createComponent(BuildingEditPageComponent);
    fixture.detectChanges();

    fixture.componentInstance.onNicknamesValidityUpdate(true);
    fixture.detectChanges();

    const saveButton = fixture.debugElement.query(By.css('button[mat-raised-button]')).nativeElement as HTMLButtonElement;
    expect(saveButton.disabled).toBe(false);
  });

  it('updates nickname form field when onNicknamesUpdate is called', () => {
    const fixture = TestBed.createComponent(BuildingEditPageComponent);
    fixture.detectChanges();

    fixture.componentInstance.onNicknamesUpdate(['alpha', 'atlas']);
    expect(fixture.componentInstance.buildingForm.currentNicknames().value()).toEqual(['alpha', 'atlas']);
  });

  it('calls console.log when saving valid form', () => {
    const fixture = TestBed.createComponent(BuildingEditPageComponent);
    fixture.detectChanges();
    fixture.componentInstance.onNicknamesValidityUpdate(true);
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});

    fixture.componentInstance.onSave();

    expect(logSpy).toHaveBeenCalled();
    logSpy.mockRestore();
  });
});
