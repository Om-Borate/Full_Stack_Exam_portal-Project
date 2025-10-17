import { Component } from '@angular/core';
import { LoginService } from '../../../services/login.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  constructor(public loginService:LoginService){}
  
  public logout(){
    this.loginService.logout();
    // It's better to navigate than to reload the window
    window.location.href = '/login';
  }
}
