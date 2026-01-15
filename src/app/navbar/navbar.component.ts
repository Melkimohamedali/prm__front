import { Component } from '@angular/core';
import { RouterModule, RouterLink } from '@angular/router';
import { TokenstorageServiceService } from '../auth/tokenstorage-service.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  private roles:string[]=[];

  isLoggedIn = false;
  showAdminpart = false;
  ShowUserpart = false;
  showSecpart = false;
  username!: string;

  constructor(private tokenservice: TokenstorageServiceService) { }

  ngOnInit(): void {

    this.isLoggedIn = !!this.tokenservice.getToken();

    if(this.isLoggedIn){
      const user =  this.tokenservice.getUser();
      this.roles = user.role;

      this.showAdminpart = this.roles.includes('ROLE_ADMIN');
      this.ShowUserpart = this.roles.includes('ROLE_USER');
      this.showSecpart = this.roles.includes('ROLE_SECRETAIRE');

      this.username = user.username;

    }

  }

  logout(){
    this.tokenservice.signOut();
    window.location.reload();
  }

}
