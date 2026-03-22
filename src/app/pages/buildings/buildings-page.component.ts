import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { BuildingItemComponent } from '../../components/building-item/building-item.component';
import { BuildingService } from '../../services/building/building.service';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-buildings',
  imports: [
    BuildingItemComponent,
    MatProgressSpinner,
  ],
  templateUrl: './buildings-page.component.html',
  styleUrl: './buildings-page.component.scss',
})
export class BuildingsPageComponent {
  private readonly buildingService = inject(BuildingService);

  readonly buildings = toSignal(this.buildingService.getBuildings(), {
    initialValue: undefined,
  });
}
