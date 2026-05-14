import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserApi } from './core/services/user-api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-return-front');
  userApi =inject(UserApi);
}
