import { Injectable, OnInit } from '@angular/core';
import { IProduct } from '../Interfaces/iproduct';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private _http: HttpClient) {}

  getProducts(): Observable<IProduct[]> {
    return this._http.get<IProduct[]>('https://localhost:7041/api/Product');
  }

  getProductByID(prodID: number): Observable<IProduct> {
    return this._http.get<IProduct>('https://localhost:7041/api/Product/' + prodID);
  }
}
