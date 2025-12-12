import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.less',
})
export class Login {
  errorMessage = '';
  loading = false;

  private formBuilder = inject(FormBuilder);

  loginForm = this.formBuilder.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.loginForm.invalid || this.loading) {
      return;
    }
    const { username, password } = this.loginForm.value;
    if (!username || !password) {
      return;
    }
    this.loading = true;
    this.authService.login(username, password).subscribe({
      next: () => {
        this.errorMessage = '';
        this.loading = false;
        this.router.navigate(['/businesses']);
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error?.error?.message || 'Login failed';
      },
    });
  }
}
