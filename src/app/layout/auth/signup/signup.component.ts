import { Component }
  from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
}
  from '@angular/forms';

import { CommonModule }
  from '@angular/common';

import { AuthService }
  from '../services/auth.service';

@Component({
  selector: 'app-signup',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  templateUrl:
    './signup.component.html'
})
export class SignupComponent {

  signupForm: FormGroup;

  constructor(

    private fb: FormBuilder,

    private userService:
      AuthService

  ) {

    this.signupForm =
      this.fb.group({

        name: ['', Validators.required],

        email: ['', Validators.required],

        password: ['', Validators.required],

        phone: ['', Validators.required]
      });
  }

  onSignup() {

    if (this.signupForm.invalid) {

      return;
    }

    this.userService

      .signUpUser(
        this.signupForm.value
      )

      .subscribe({

        next: (res) => {

          console.log(res);

          alert("Signup Success");
        },

        error: (err) => {

          console.log(err);

          alert("Signup Failed");
        }
      });
  }
}