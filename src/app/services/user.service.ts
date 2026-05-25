import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  url = environment.baseUrl + '/travelgo';
  loginUrl = this.url + '/userLogin';

  signUpUrl = this.url + '/userSignup';

  constructor(private http: HttpClient) { }

  loginUser(userData: any) {

    return this.http.post(this.loginUrl, userData);
  }

  signUpUser(userData: any) {

    return this.http.post(this.signUpUrl, userData);
  }
}

