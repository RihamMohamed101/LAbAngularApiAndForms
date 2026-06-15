import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../../Services/auth';

@Component({
  selector: 'app-nav-bar',
  imports: [RouterLink],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  islog: boolean = false;

  constructor(private _auth: Auth) {
    _auth.userToken.subscribe({
      next: () => {
        if (_auth.userToken.getValue()) {
          this.islog = true;
        } else {
          this.islog = false;
        }
      },
    });
  }

  signout() {
    this._auth.signOut();
  }
}
