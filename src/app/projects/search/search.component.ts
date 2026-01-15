import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product';
import { ProductsService } from '../../services/products.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // ✅ important

@Component({
  selector: 'app-search',
  imports: [CommonModule, FormsModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit{
   text!: string;
  category!: string;
  products!: Product[];

  constructor(private productService: ProductsService) { }

  ngOnInit() {
    this.text = 'product name';
    this.category = '---------';
    this.products = [];
  }

  onSubmit(): void {
    this.productService.searchProduct(this.category, this.text).subscribe({
      next: data => this.products = data,
      error: err => console.log('Error fetching products : ' + err)
    });
  }

  loadProducts():void{
    this.productService.getProducts().subscribe(
      {
        next: data=> {this.products = data;
          console.log(('listproduct'));
          
        },
        error:err =>console.error('Error', err)
      }
    );
  }


  update(id: number) { }
  delete(id: number) { }

}
