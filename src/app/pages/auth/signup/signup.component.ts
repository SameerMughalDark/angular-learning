import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../../core/services/auth';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  myForm: FormGroup;

  constructor(
    private formB: FormBuilder,
    private authService: AuthService,
    private router: Router,
  ) {
    this.myForm = this.formB.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  signupFrom() {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched(); // show errors
      return;
    }
    this.authService.registerUser(this.myForm.value).subscribe({
      next: (res) => {
        console.log('SUCCESS:', res);
        alert(` ${res.msg || 'Registration successful'}! Please log in.`);
        this.myForm.reset();
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.log('ERROR STATUS:', err.status);
        console.log('ERROR MESSAGE:', err.error);
        alert(`Error ${err.status}: ${err.error.msg || 'Registration failed'}`);
      },
    });
  }
}
