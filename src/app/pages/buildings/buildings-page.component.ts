import { Component, inject, OnInit, signal } from '@angular/core';
import { BuildingItemComponent } from '../../components/building-item/building-item.component';
import { Building, BuildingService } from '../../services/building/building.service';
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
export class BuildingsPageComponent implements OnInit {
  private readonly buildingService = inject(BuildingService);
  readonly buildings = signal<Building[]>([]);

  ngOnInit(): void {
    this.buildingService.getBuildings().subscribe((buildings) => this.buildings.set(buildings));
  }
}
