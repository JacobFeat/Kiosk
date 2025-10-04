import { Component, OnInit } from '@angular/core';
import { ProductsListComponent } from "../../components/products-list/products-list.component";

@Component({
  selector: 'app-products-list-container',
  templateUrl: './products-list-container.component.html',
  styleUrls: ['./products-list-container.component.scss'],
  imports: [ProductsListComponent],
})
export class ProductsListContainerComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
