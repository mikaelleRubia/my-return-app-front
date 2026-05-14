import { email, form, minLength, required, FormField } from '@angular/forms/signals';
import { Component, inject, signal, computed } from '@angular/core';
import { UserApi } from '../../../../core/services/user-api';
import { Router } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { tap, } from 'rxjs';
import { ILoginParams } from '../../../../shared/models/user-login-params';
import { setErrorMessageLogin } from '../../../../shared/utils/set-error-message';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [FormField],
  templateUrl: './login-form.html',
  styleUrl: './login-form.scss',
})
export class LoginForm {
  private readonly _userApi = inject(UserApi);
  private readonly _router = inject(Router);

  registrationMessage = signal<string | undefined>(history.state?.successMessage);


  loginModel = signal({
    email: '',
    password: '',
  });

  loginForm = form(this.loginModel, (fieldPath) => {
    required(fieldPath.email, { message: 'O email é obrigatório.' });
    email(fieldPath.email, { message: 'O E-mail está inválido.' });

    required(fieldPath.password, { message: 'A senha é obrigatória.' });
    minLength(fieldPath.password, 8, { message: 'A senha deve ter no mínimo 8 caracteres.' });
  });

  loginParams = signal<ILoginParams | undefined>(undefined);
  loginResource = rxResource({
    params: () => this.loginParams(),
    stream: ({ params }) => this._userApi.login(params.email, params.password)
      .pipe(
        tap((user) => {
          console.log(user.user.role);
          if (user.user.role === 'ADMIN') {
            this._router.navigate(['/control-panel']);
          } else {
            this._router.navigate(['/dashboard']);
          }
        })
      )
  });

  loginError = computed(() => setErrorMessageLogin(this.loginResource.error()));

  login() {
    const credentials = this.loginForm().value();
    this.loginParams.set(credentials)

  }
}
