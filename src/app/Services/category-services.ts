import { EventEmitter, Injectable } from '@angular/core';
import { ICategory } from '../Interfaces/category';

@Injectable({
  providedIn: 'root',
})
export class CategoryServices {




  categories:ICategory[] = []

  constructor() {
    this.categories = [
      {id:1 , name:"cat1"},
      {id:2 , name:"CAT2"}
    ]
  }

  getAllCategory():ICategory[] {
    return this.categories;
  }
}
