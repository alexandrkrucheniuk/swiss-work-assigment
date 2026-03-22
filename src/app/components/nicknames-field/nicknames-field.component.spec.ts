import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NicknamesFieldComponent } from './nicknames-field.component';

async function whenNicknameValidationSettled(
  component: NicknamesFieldComponent,
  index: number,
  timeoutMs = 5000
): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    if (component.getStatus(index) !== 'pending') {
      return;
    }
    await new Promise((r) => setTimeout(r, 25));
  }
  throw new Error(`Nickname row ${index} still pending after ${timeoutMs}ms`);
}

describe('NicknamesFieldComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NicknamesFieldComponent],
    }).compileComponents();
  });

  it('adds and removes nickname rows', () => {
    const fixture = TestBed.createComponent(NicknamesFieldComponent);
    const component = fixture.componentInstance;

    fixture.componentRef.setInput('initialNicknames', ['alpha']);
    fixture.detectChanges();

    expect(component.nicknames()).toEqual(['alpha']);

    component.addNickname();
    expect(component.nicknames()).toEqual(['alpha', '']);

    component.removeNickname(1);
    expect(component.nicknames()).toEqual(['alpha']);
  });

  it('emits invalid status for nickname not starting with "a"', async () => {
    const fixture = TestBed.createComponent(NicknamesFieldComponent);
    const component = fixture.componentInstance;
    const validitySpy = vi.fn();

    component.nicknamesValidityChange.subscribe(validitySpy);
    fixture.componentRef.setInput('initialNicknames', ['alpha']);
    fixture.detectChanges();
    await whenNicknameValidationSettled(component, 0);

    component.updateValue(0, 'beta');
    await whenNicknameValidationSettled(component, 0);
    fixture.detectChanges();

    expect(component.getStatus(0)).toBe('invalid');
    expect(validitySpy).toHaveBeenLastCalledWith(false);
  });

  it('does not show error for newly added untouched row', () => {
    const fixture = TestBed.createComponent(NicknamesFieldComponent);
    fixture.detectChanges();
    fixture.componentInstance.addNickname();
    fixture.detectChanges();

    const errorNodes = fixture.debugElement.queryAll(By.css('.nickname-error-text'));
    expect(fixture.componentInstance.isTouched(0)).toBe(false);
    expect(errorNodes.length).toBe(0);
  });

  it('sets status to valid for nickname that starts with "a"', async () => {
    const fixture = TestBed.createComponent(NicknamesFieldComponent);
    const component = fixture.componentInstance;

    fixture.componentRef.setInput('initialNicknames', ['alpha']);
    fixture.detectChanges();
    await whenNicknameValidationSettled(component, 0);

    component.updateValue(0, 'atlas');
    await whenNicknameValidationSettled(component, 0);

    expect(component.getStatus(0)).toBe('valid');
  });

  it('marks row as touched after first input', () => {
    const fixture = TestBed.createComponent(NicknamesFieldComponent);
    const component = fixture.componentInstance;
    fixture.detectChanges();

    component.addNickname();
    expect(component.isTouched(0)).toBe(false);

    component.updateValue(0, 'beta');
    expect(component.isTouched(0)).toBe(true);
  });

  it('emits true validity for empty list', () => {
    const fixture = TestBed.createComponent(NicknamesFieldComponent);
    const component = fixture.componentInstance;
    const validitySpy = vi.fn();
    component.nicknamesValidityChange.subscribe(validitySpy);

    fixture.componentRef.setInput('initialNicknames', []);
    fixture.detectChanges();

    expect(validitySpy).toHaveBeenCalledWith(true);
  });
});
