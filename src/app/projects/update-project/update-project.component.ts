import { Component } from '@angular/core';
import { Product } from '../../models/product';
import { ProductsService } from '../../services/products.service';
import { CommonModule } from '@angular/common'; // ✅ important
import { FormsModule } from '@angular/forms'; 

import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-update-project',
  imports: [FormsModule],
  templateUrl: './update-project.component.html',
  styleUrl: './update-project.component.css'
})

 
export class UpdateProjectComponent {

  constructor (private productService:ProductsService, private route: ActivatedRoute, private router:Router ){}

   productId!: number ;
   p!:Product;

  ngOnInit(){
      this.productId = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProduct(this.productId).subscribe({
  next: (data) => {
    this.p = data;
  },
  error: (err) => {
    console.error('Error', err);
  }
});

  
  }

 saveProduct(): void {
  this.productService.updateProduct(this.productId, this.p).subscribe({
    next: (data) => {
        // redirection vers la liste
      this.router.navigate(['\products']); // <-- met le chemin de ton composant liste
    },
    error: (err) => console.error('Erreur lors de update :', err)
  });
}


}

