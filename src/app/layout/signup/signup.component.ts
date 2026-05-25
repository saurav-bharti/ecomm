import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {

  user = {
    name: '',
    password: '',
    emailAddress: ''
  };
  constructor(private userService: UserService) { }
  onSubmit() {
    this.userService.signUpUser(this.user)
      .subscribe(
        {
          next: (response: any) => {
            console.log('signup', response);
            alert('signUp Successful');
          },
          error: (error: any) => {

            console.log(error);

            alert('Error');

          }
        }
      );
  }


}
