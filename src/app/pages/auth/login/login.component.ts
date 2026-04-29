import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../../core/services/auth';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginForm: FormGroup;
  constructor(
    private formB: FormBuilder,
    private auth: AuthService,
    private router: Router,
  ) {
    this.loginForm = this.formB.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }
  onLogin() {
    if (this.loginForm.valid) {
      this.auth.loginUser(this.loginForm.value).subscribe({
        next: (resp) => {
          console.log('Success:', resp.body); // full response
          const token = resp.body?.token;
          if (token) {
            localStorage.setItem('authToken', token);
          }

          // ✅ navigate
          this.router.navigate(['/notes']); // change route as needed
        },
        error: (err) => {
          console.log('Error:', err);
          alert('Invalid email or password');
        },
      });
    } else {
      alert('Please fill in all fields correctly.');
    }
  }
}
