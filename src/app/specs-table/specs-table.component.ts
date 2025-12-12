import { CommonModule } from '@angular/common';
import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-specs-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './specs-table.component.html',
  styleUrl: './specs-table.component.scss'
})
export class SpecsTableComponent {
  @Input() specs: { key: string, value: string }[] = [];

}
