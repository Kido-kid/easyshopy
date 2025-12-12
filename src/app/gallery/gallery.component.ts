import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent implements OnChanges {

  @Input() images: string[] = [];
  selectedImage: string = '';

  ngOnChanges(changes: SimpleChanges) {
    if (changes['images'] && this.images?.length > 0) {
      this.selectedImage = this.images[0];
    }
  }

  selectImage(img: string) {
    this.selectedImage = img;
  }
}
