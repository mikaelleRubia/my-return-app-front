import { Component } from '@angular/core';
import { LucideAngularModule, BellDot, LogOut } from 'lucide-angular';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly BellDot = BellDot;
  readonly LogOut = LogOut 
}
