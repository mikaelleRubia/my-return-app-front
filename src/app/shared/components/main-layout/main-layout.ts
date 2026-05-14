import { Component } from '@angular/core';
import { LucideAngularModule, BellDot, LogOut } from 'lucide-angular';
import { Sidebar } from "../sidebar/sidebar";
import { Header } from "../header/header";
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    LucideAngularModule,
    Sidebar,
    Header,
    RouterOutlet
],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  readonly BellDot = BellDot;
  readonly LogOut = LogOut 
}
