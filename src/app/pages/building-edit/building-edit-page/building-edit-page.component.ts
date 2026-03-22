import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { form, FormField, required, disabled } from '@angular/forms/signals';
import { Building } from '../../../models/building.model';
import { BuildingService } from '../../../services/building/building.service';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardTitle
} from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { MatDivider } from '@angular/material/list';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { NicknamesFieldComponent } from '../../../components/nicknames-field/nicknames-field.component';

@Component({
  selector: 'app-building-edit-page',
  imports: [
    MatCardActions,
    MatButton,
    MatDivider,
    MatCard,
    MatCardTitle,
    MatCardContent,
    MatCardHeader,
    MatFormField,
    MatLabel,
    MatInput,
    ReactiveFormsModule,
    RouterLink,
    FormField,
    NicknamesFieldComponent,
  ],
  templateUrl: './building-edit-page.component.html',
  styleUrl: './building-edit-page.component.scss',
})
export class BuildingEditPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly buildingService = inject(BuildingService);

  readonly buildingModel = signal<Building>({
    id: '',
    address: '',
    description: '',
    currentNicknames: [],
  });

  readonly buildingForm = form(this.buildingModel, (schemaPath) => {
    disabled(schemaPath.id);
    required(schemaPath.address, { message: 'Address is required' });
    required(schemaPath.description, { message: 'Description is required' });
  });

  readonly allNicknamesValid = signal<boolean>(true);

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.buildingService
        .getBuildingById(id)
        .pipe(takeUntilDestroyed())
        .subscribe((data) => {
          if (data) {
            this.buildingForm.id().value.set(data.id);
            this.buildingForm.address().value.set(data.address);
            this.buildingForm.description().value.set(data.description);
            this.buildingForm.currentNicknames().value.set(data.currentNicknames);
          }
        });
    }
  }

  onSave() {
    if (this.buildingForm().valid()) {
      console.log('Save', this.buildingForm().value());
    }
  }

  onNicknamesUpdate(newNicknames: string[]) {
    this.buildingForm.currentNicknames().value.set(newNicknames);
  }

  onNicknamesValidityUpdate(isValid: boolean) {
    this.allNicknamesValid.set(isValid);
  }
}
