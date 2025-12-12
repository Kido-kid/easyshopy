import { Component } from '@angular/core';
import { ProductCardComponent } from '../../product-card/product-card.component';
import { GalleryComponent } from '../../gallery/gallery.component';
import { SpecsTableComponent } from '../../specs-table/specs-table.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProductCardComponent,GalleryComponent,SpecsTableComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
