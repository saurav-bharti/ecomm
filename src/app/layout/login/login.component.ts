import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  user = {
    name: '',
    password: ''
  };

  constructor(private userService: UserService) { }

  onSubmit() {

    this.userService.loginUser(this.user)
      .subscribe({

        next: (response: any) => {

          console.log('User LoggedIn', response);

          alert('Login Successful');

        },

        error: (error: any) => {

          console.log(error);

          alert('Error');

        }

      });
  }
}