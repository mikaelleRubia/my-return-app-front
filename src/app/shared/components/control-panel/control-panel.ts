import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LucideAngularModule, Monitor, Users } from 'lucide-angular';

@Component({
  selector: 'app-control-panel',
  imports: [LucideAngularModule],
  templateUrl: './control-panel.html',
  styleUrl: './control-panel.scss',
})
export class ControlPanel {
  private readonly _router = inject(Router);
  readonly Monitor = Monitor;
  readonly Users = Users;

  goToManageUsers() {
    this._router.navigate(['/manage-user']);
}

}
