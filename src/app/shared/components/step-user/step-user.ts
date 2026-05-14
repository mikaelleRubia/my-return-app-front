import { Component, computed, inject, signal } from '@angular/core';
import { NewUserForm } from '../../../core/services/new-user-form';
import { ReactiveFormsModule } from '@angular/forms';
import { IRegisterParams } from '../../models/user-register-params';

import { rxResource } from '@angular/core/rxjs-interop';
import { UserApi } from '../../../core/services/user-api';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { setErrorMessageRegister } from '../../utils/set-error-register-message';
import { tap } from 'rxjs';
import { IUpdateParams } from '../../models/user-update-params';

@Component({
  selector: 'app-step-user',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './step-user.html',
  styleUrl: './step-user.scss',
})
export class StepUser {


  private readonly _activate_route = inject(ActivatedRoute);
  private readonly _userApi = inject(UserApi);
  private readonly _router = inject(Router);

  readonly _newUserForm = inject(NewUserForm);

  private default_password = "Senha1234"
  id = signal<number | null>(null);

  ngOnInit() {
    const id = this._activate_route.snapshot.paramMap.get('id');

    if (id) {
      this.id.set(Number(id));
      this._userApi.loadUser(Number(id)).subscribe((response) => {
        console.log(response);
        this._newUserForm.newUserFormGroup.patchValue({
          username: response.username,
          fullName: response.fullName,
          email: response.email,
          roleId: response.role === 'ADMIN' ? '1' : '2',
        });
      });
    }

  }


  newUserParams = signal<IRegisterParams | undefined>(undefined);
  upadateUserParams = signal<IUpdateParams | undefined>(undefined);
  successMessage = signal('');

  registerResource = rxResource({
    params: () => this.newUserParams(),

    stream: ({ params }) => {
      if (!params) {
        throw new Error('Parâmetros não informados');
      }
      return this._userApi.register(params.username, params.email, this.default_password, params.fullName, Number(params.roleId)
      )
        .pipe(
          tap(() => {
            this.successMessage.set(
              'Usuário registrado com sucesso!'
            );
            this._newUserForm.newUserFormGroup.reset();

            this.newUserParams.set(undefined);
          })
        );
    }
  });

  updateResource = rxResource({
    params: () => this.upadateUserParams(),

    stream: ({ params }) => {

      if (!params) {
        throw new Error('Parâmetros não informados');
      }

      const id = this.id();

      if (!id) {
        throw new Error('Usuário não informado');
      }

      return this._userApi
        .updateUser(
          params.username,
          params.email,
          params.fullName,
          id
        )
        .pipe(
          tap(() => {

            this.successMessage.set(
              'Usuário atualizado com sucesso!'
            );

            this._newUserForm.newUserFormGroup.reset();

            this.upadateUserParams.set(undefined);

            this._router.navigate(['/manage-user']);

          })
        );
    }
  });

  updateAdmin() {
    const formValues = this._newUserForm.newUserFormGroup.value;
    console.log(formValues);
    const userId = this.id();

    if (!userId) return;

    this.upadateUserParams.set(formValues);

    if (formValues.deleted === false) {
      this._userApi.updateRole(Number(formValues.roleId), userId).subscribe({
        next: () => console.log('Role atualizada'),
        error: (err) => console.error('Erro ao atualizar role', err)
      });
    }
  }


  registerError = computed(() => setErrorMessageRegister(this.registerResource.error()));
  isEditMode = computed(() => this._activate_route.snapshot.paramMap.get('id'));


  register() {
    const credentials = this._newUserForm.newUserFormGroup.value;
    this.newUserParams.set(credentials)

  }

}
