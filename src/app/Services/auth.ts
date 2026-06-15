import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../Interfaces/user';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  userToken: BehaviorSubject<string> = new BehaviorSubject('');

  constructor(
    private _http: HttpClient,
    private _router: Router,
  ) {
    if (localStorage.getItem('token')) {
      this.userToken.next(localStorage.getItem('token')!);
    }
  }

  signUp(info: User): Observable<any> {
    return this._http.post('https://localhost:7041/api/Account/register', info);
  }

  signIn(info: User): Observable<any> {
    return this._http.post('https://localhost:7041/api/Account/login', info);
  }

  setUserToken() {
    this.userToken.next(localStorage.getItem('token') || '');
  }

  signOut() {
    localStorage.removeItem('token');
    this.userToken.next('');
    this._router.navigate(['/login']);
  }
}
