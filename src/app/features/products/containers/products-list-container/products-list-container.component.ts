import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { ProductsListComponent } from "../../components/products-list/products-list.component";
import { CategoryFilterService } from '../../../../shared/services/category-filter.service';

@Component({
  selector: 'app-products-list-container',
  templateUrl: './products-list-container.component.html',
  styleUrls: ['./products-list-container.component.scss'],
  imports: [ProductsListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductsListContainerComponent {
  private readonly categoryFilterService = inject(CategoryFilterService);

  readonly selectedCategoryId = this.categoryFilterService.selectedCategoryId;
}
