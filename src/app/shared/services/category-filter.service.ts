import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CategoryFilterService {
  readonly selectedCategoryId = signal<string | null>(null);

  selectCategory(categoryId: string | null) {
    this.selectedCategoryId.set(categoryId);
  }
}
