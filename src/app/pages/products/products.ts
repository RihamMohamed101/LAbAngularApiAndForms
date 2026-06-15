import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { IProduct } from '../../Interfaces/iproduct';
import { ProductService } from '../../Services/product-service';
import { RouterLink } from '@angular/router';
import { Category } from './Component/category/category';
import { CategoryServices } from '../../Services/category-services';

@Component({
  selector: 'app-products',
  imports: [RouterLink, Category],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  productItems: IProduct[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
     this.productService.getProducts().subscribe({
      next:(data)=>{
        console.log(data);
        this.productItems = data ;
      }
     })
  }
}
