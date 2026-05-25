import { HttpClient }
  from '@angular/common/http';

import { Injectable }
  from '@angular/core';

import { environment }
  from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl =
    environment.apiUrls.auth;

  private signupUrl =
    `${this.baseUrl}/signup`;

  private loginUrl =
    `${this.baseUrl}/login`;

  constructor(
    private http: HttpClient
  ) { }

  // SIGNUP
  signUpUser(data: any) {

    return this.http.post(
      this.signupUrl,
      data
    );
  }

  // LOGIN
  loginUser(data: any) {

    return this.http.post(
      this.loginUrl,
      data
    );
  }
}