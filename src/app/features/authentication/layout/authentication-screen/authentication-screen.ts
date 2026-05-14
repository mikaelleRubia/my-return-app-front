import { Component } from '@angular/core';
import { RouterOutlet} from "@angular/router";

@Component({
  selector: 'app-authentication-screen',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './authentication-screen.html',
  styleUrl: './authentication-screen.scss',
})
export class AuthenticationScreen {}
