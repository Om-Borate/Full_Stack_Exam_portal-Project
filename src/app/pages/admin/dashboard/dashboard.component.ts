import { Component, OnInit } from '@angular/core';
import { LoginService } from '../../../services/login.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit{
  isLoggedIn = false;
  user:any= null;
  constructor(public loginService:LoginService) {}

  ngOnInit(): void {
      // this.isLoggedIn = this.loginService.isLoggedIn();
      // this.user = this.loginService.getUser();
      // this.loginService.loginStatusSubject.asObservable().subscribe((data)=>{
      //   this.isLoggedIn = this.loginService.isLoggedIn();
      //   this.user = this.loginService.getUser();
      // });
  }
  
//   public logout(){
//  this.loginService.logout();
//   window.location.reload();
//   }
  
}
{

}
