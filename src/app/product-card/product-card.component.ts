import { Component, Input } from '@angular/core';
import { GalleryComponent } from '../gallery/gallery.component';
import { SpecsTableComponent } from '../specs-table/specs-table.component';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [GalleryComponent,SpecsTableComponent],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {
  @Input() type: 'phone' | 'laptop' = 'phone';
  @Input() title!: string;
  @Input() description!: string;
  @Input() price!: string;
  @Input() discount!: string;
  @Input() oldPrice!: string;
  @Input() images: string[] = [];
  @Input() specs: { key: string, value: string }[] = [];

}
