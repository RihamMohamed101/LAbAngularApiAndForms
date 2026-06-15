import { Component } from '@angular/core';
import {
  ɵInternalFormsSharedModule,
  FormBuilder,
  ReactiveFormsModule,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Auth } from '../../Services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm!: FormGroup;

  apiError: string = ' ';
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private _authService: Auth,
    private _router: Router,
  ) {
    this.loginForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      // email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  login(loginForm: FormGroup) {
    console.log(loginForm);
    this.markAllControlsTouched(loginForm);
    this.apiError = ' ';
    if (loginForm.valid && !this.isLoading) {
      this.isLoading = true;
      this._authService.signIn(loginForm.value).subscribe({
        next: (data) => {
          console.log(data);
          if (data.token) {
            localStorage.setItem('token', data.token);
            this._authService.setUserToken();
            this._router.navigate(['/home']);
          }
        },
        error: (error) => {
          console.log(error);
          this.isLoading = false;
          this.apiError = error.error[0].description;
        },
      });
    }
  }

  markAllControlsTouched(form: FormGroup) {
    Object.values(form.controls).forEach((c) => {
      c.markAsTouched();
    });
  }
}
