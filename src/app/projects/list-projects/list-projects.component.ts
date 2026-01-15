import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ProductsService } from '../../services/products.service';
import { CommonModule } from '@angular/common'; // ✅ important
import { FormsModule } from '@angular/forms'; 
import { Router } from '@angular/router';
@Component({
  selector: 'app-list-projects',
   imports: [CommonModule, FormsModule],
  templateUrl: './list-projects.component.html',
  styleUrl: './list-projects.component.css'
})
export class ListProjectsComponent {
  products:Product[]=[];
 p : Product =new Product ;
  constructor (private productService:ProductsService, private route: Router ){}

  ngOnInit(){
    this.loadProducts();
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

    deleteProduct(id: number): void {
    
      this.productService.deleteProduct(id).subscribe({
        next: data => this.route.navigate(['/products'])
          ,
        error : err => window.console.log("error")
        });
  }

   updateProduct(id: number): void {
      this.route.navigate(['update-product',id]);
    
  }

saveProduct(): void {
  this.productService.addProduct(this.p).subscribe({
    next: (data) => {
      console.log('Produit ajouté :', data);
      // redirection vers la liste
      this.route.navigate(['\products']); // <-- met le chemin de ton composant liste
    },
    error: (err) => console.error('Erreur lors de l’ajout :', err)
  });
}






  commentProduct(id: number): void{
    this.route.navigate(['comment-product',id]);

  }


}
