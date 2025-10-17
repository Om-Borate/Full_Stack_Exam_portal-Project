import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UsersService } from '../../services/users.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import swal from 'sweetalert2';
import { OtpService } from '../../services/otp.service';
import { NgxUiLoaderService } from 'ngx-ui-loader';


@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  public signupForm!: FormGroup;
  otpVerified = false;

  constructor(
    private userService: UsersService,
    private fb: FormBuilder,
    private snack: MatSnackBar,
    private router: Router,
    private otp: OtpService,
    private loader: NgxUiLoaderService
   
  ) {}

  ngOnInit(): void {
    this.signupForm = this.fb.group({
      userName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      phone: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]]
    });
  }

  public openOtpPopup() {
    const email = this.signupForm.get('email')?.value;
    if (!email) {
      swal.fire('Error', 'Please enter your email before requesting OTP.', 'error');
      return;
    }
    // First, send the email to backend to trigger OTP
    this.otp.sendOtp({ email }).subscribe(
      () => {
        // After OTP is sent, show the popup to enter OTP
        swal.fire({
          title: 'Enter OTP',
          input: 'text',
          inputLabel: 'OTP',
          inputPlaceholder: 'Enter the OTP sent to your email',
          showCancelButton: true,
          confirmButtonText: 'Verify',
          cancelButtonText: 'Cancel'
        }).then((result) => {
          if (result.isConfirmed) {
            const otpData = {
              email: email,
              otp: result.value
            };
            // Use verifyOtp here!
            this.otp.verifyOtp(otpData).subscribe(
              (response) => {
                if (response == true) {
                  swal.fire('Verified!', 'Your OTP has been verified.', 'success');
                  this.otpVerified = true;
                } else {
                  swal.fire('Error', 'OTP verification failed.', 'error');
                  this.otpVerified = false;
                }
              },
              (error) => {
                swal.fire('Error', 'OTP verification failed.', 'error');
              }
            );
          }
        });
      },
      () => {
        swal.fire('Error', 'Failed to send OTP. Please try again.', 'error');
      }
    );
  }

  public onSubmit() {
      if (!this.otpVerified) { // Check the otpVerified flag
    swal.fire('Error', 'Please verify your OTP before registering.', 'error');
    return;
  }
    if (this.signupForm.invalid) {
      this.snack.open('Please fill all required fields correctly !!', 'ok', {
        duration: 3000,
        direction: 'ltr',
        verticalPosition: 'top'
      });
      swal.fire({ text: "Please fill all required fields correctly !!", icon: "error" });
      return;
    }
    //add user functionality
    this.userService.addUser(this.signupForm.value).subscribe(
      (data: any) => {
        console.log(data);
        this.snack.open('Registered Successfully !!' + data.id, 'ok', {
          duration: 2000,
          direction: 'ltr',
        });
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      (error) => {
        console.log(error);
        swal.fire({
          icon: "error",
          title: "Error",
          text: "Registration Failed! Email or Phone number already in use."
        });
        this.snack.open('Something went wrong', 'ok', {
          duration: 3000,
          direction: 'ltr',
          verticalPosition: 'top',
          horizontalPosition: 'right'
        });
      }
    );
  }
}
