import { Component } from '@angular/core';
import { LucideAngularModule, LayoutDashboard, Building2, Bell, BellDot, Stethoscope } from 'lucide-angular';


@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  readonly LayoutDashboard = LayoutDashboard
  readonly Building2 = Building2
  readonly Bell = Bell
  readonly BellDot =BellDot
  readonly Stethoscope =Stethoscope
}

