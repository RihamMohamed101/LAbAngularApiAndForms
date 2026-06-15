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
  selector: 'app-register',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm!: FormGroup;
  apiError: string = ' ';
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private _authService: Auth,
    private _router: Router,
  ) {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      // email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  register(regForm: FormGroup) {
    console.log(regForm);
    this.markAllControlsTouched(regForm);
    this.apiError = ' ';
    if (regForm.valid && !this.isLoading) {
      this.isLoading = true;
      this._authService.signUp(regForm.value).subscribe({
        next: (data) => {
          console.log(data);
          if (data.message == 'User Registered Successfully') {
            this._router.navigate(['/login']);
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

// Reactive-form==? module
// import
// in  form  [formGroup] = registerForm
// Template-driven form
