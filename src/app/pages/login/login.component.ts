import { Component,OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import swal from 'sweetalert2';
import { LoginService } from '../../services/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  public loginForm!: FormGroup;

  constructor(private fb: FormBuilder,private loginService:LoginService,private router: Router) {}
  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }
  public loading = false;

  onSubmit() {
  if (this.loginForm.invalid) {
    swal.fire({
      text: "Please fill all fields correctly!",
      title: 'Missing Fields',
      icon: "error"
    });
    return;
  }

  this.loading = true;

  this.loginService.checkUser(this.loginForm.value).subscribe(
    (data: any) => {
        this.loginService.loginUser(data.token);

        //see how is logiged in
        this.loginService.getCurrentUser().subscribe(
          (user: any) => {
             this.loginService.setUser(user);
             console.log("Logged in user:", user);
            //if user is admin redirect to admin page 
            // if normal user redirect to user page
           if (this.loginService.getUserRole() == 'ADMIN') {
              this.router.navigate(['admin']);
                  this.loginService.loginStatusSubject.next(true);
              console.log(this.loginService.getUserRole());
            }
            else if (this.loginService.getUserRole() == 'NORMAL') {
              this.router.navigate(['user']);
               this.loginService.loginStatusSubject.next(true);
               console.log(this.loginService.getUserRole());
            }
            else {
              swal.fire({
                text: "Unrecognized user role. Please contact support.",
                title: 'Login Error',
                icon: "error"
              }); 
            }
             swal.fire({
              text: "Login successful!",
              title: 'Welcome',
              icon: "success",
              timer: 2000,
              showConfirmButton: false
            });
         //   console.log("User role:", this.loginService.getUserRole());
          },
          (error) => {
            console.error("User fetch failed:", error);
            swal.fire({
              text: "Login succeeded but failed to fetch user details.",
              title: 'Partial Success',
              icon: "warning"
            });
            // this.router.navigate(['/login']); 
          }
        );
      },  
   (error) => {
      console.error("Login error:", error);
      swal.fire({
        text: "Something went wrong!",
        title: 'Login Error',
        icon: "error"
      });
    }
  );
}

}