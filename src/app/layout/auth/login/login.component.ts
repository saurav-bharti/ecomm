import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {

  loginForm: any;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService) {

    this.loginForm =
      this.fb.group({

        email: [''],
        password: ['']
      });
  }

  onLogin() {

    this.authService

      .loginUser(this.loginForm.value)

      .subscribe({

        next: (res: any) => {

          console.log(res);
        },

        error: (err: any) => {

          console.log(err);
        }
      });
  }
}