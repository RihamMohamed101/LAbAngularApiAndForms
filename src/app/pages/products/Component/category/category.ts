import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { ICategory } from '../../../../Interfaces/category';
import { CategoryServices } from '../../../../Services/category-services';

@Component({
  selector: 'app-category',
  imports: [],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category implements OnInit {

   categoryItemes : ICategory[] | undefined
@Output() onCategoryChanged = new EventEmitter<number>();
   
   constructor(private _categoryService:CategoryServices) {
    
   }
  ngOnInit(): void {
    this.categoryItemes = this._categoryService.getAllCategory();
  }


 onCheckChange(event: any, catId: number) {
    if (event.target.checked) {
      this.onCategoryChanged.emit(catId); 
  
  }
}
}
