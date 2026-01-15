import { Routes } from '@angular/router';
import { ListProjectsComponent } from './projects/list-projects/list-projects.component';
import { AddProjectComponent } from './projects/add-project/add-project.component';
import { SearchComponent } from './projects/search/search.component';
import path from 'path';
import { UpdateProjectComponent } from './projects/update-project/update-project.component';
import { CommentProductComponent } from './comments/comment-product/comment-product.component';

export const routes: Routes = [

{path :"" ,component:ListProjectsComponent}, 
{path:"products", component:ListProjectsComponent},
{path:"add-product", component:AddProjectComponent},
{path:"search-product", component:SearchComponent},
{path:"update-product/:id", component:UpdateProjectComponent},
{path:"comment-product/:id", component:CommentProductComponent}


];
