import { Component,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductsService } from '../../services/products.service';
import { CommonModule } from '@angular/common'; // ✅ important
import { Router } from '@angular/router'; // ✅ Angular Router



@Component({
  selector: 'app-add-project',
  imports: [FormsModule],
  standalone: true,   
  templateUrl: './add-project.component.html',
  styleUrl: './add-project.component.css'
})
export class AddProjectComponent implements OnInit{

 

  p: Product = new Product(); 
 






  
  constructor (private productService:ProductsService, private router: Router){}

  
  ngOnInit(): void {
     
  }

saveProduct(): void {
  this.productService.addProduct(this.p).subscribe({
    next: (data) => {
      console.log('Produit ajouté :', data);
      // redirection vers la liste
      this.router.navigate(['/products']); // <-- met le chemin de ton composant liste
    },
    error: (err) => console.error('Erreur lors de l’ajout :', err)
  });
}


//double way bunding/ onewaybunding

}
