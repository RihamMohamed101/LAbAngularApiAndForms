import { Component, OnInit, signal, Signal } from '@angular/core';
import { IProduct } from '../../../../Interfaces/iproduct';
import { ProductService } from '../../../../Services/product-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  productItem = signal<IProduct | undefined>(undefined);

  constructor(
    private _activeRoute: ActivatedRoute,
    private _productService: ProductService,
  ) {}

  ngOnInit(): void {
    const ID = Number(this._activeRoute.snapshot.paramMap.get('id'));
    this._productService.getProductByID(ID).subscribe({
      next: (product) => {
        console.log(product);
        this.productItem.set(product);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
