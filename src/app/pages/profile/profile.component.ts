import { Component, OnInit } from '@angular/core';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit{
  isLoggedIn = false;
  user:any= null;
  constructor(public loginService:LoginService) {}

  ngOnInit(): void {
      this.isLoggedIn = this.loginService.isLoggedIn();
      this.user = this.loginService.getUser();
      this.loginService.loginStatusSubject.asObservable().subscribe((data)=>{
        this.isLoggedIn = this.loginService.isLoggedIn();
        this.user = this.loginService.getUser();
     });
  }
  
  public logout(){
 this.loginService.logout();
  window.location.reload();
  }
  


}
