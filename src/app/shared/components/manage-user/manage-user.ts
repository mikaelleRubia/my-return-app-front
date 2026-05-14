import { Component, inject, computed, signal } from '@angular/core';
import { LucideAngularModule, Users, Eye, Pencil, Trash2, Search } from 'lucide-angular';
import { UserApi } from '../../../core/services/user-api';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { tap, } from 'rxjs';
import { DatePipe } from "@angular/common"

@Component({
  selector: 'app-manage-user',
  imports: [LucideAngularModule, DatePipe, RouterLink, RouterLinkActive],
  templateUrl: './manage-user.html',
  styleUrl: './manage-user.scss',
})
export class ManageUser {


  private readonly _userApi = inject(UserApi);
  private readonly _router = inject(Router);

  readonly Users = Users;
  readonly Eye = Eye;
  readonly Pencil = Pencil;
  readonly Trash2 = Trash2;
  readonly Search = Search;

  currentPage = signal(0);
  pageSize = signal(10);
  sortDirection = signal('ASC');
  refreshTrigger = signal(0);

  userResource = rxResource({
    params: () => ({
      page: this.currentPage(),
      size: this.pageSize(),
      direction: this.sortDirection(),
      refresh: this.refreshTrigger()
    }),
    stream: ({ params }: any) => this._userApi.userAll(params.page, params.size, params.direction).pipe(
      tap((response) => {
        console.log('Usuários carregados:', response);
      })
    )
  });


  users = computed(() => {
    const data = this.userResource.value();

    if (!data) return [];

    if ((data as any).content && Array.isArray((data as any).content)) {
      return (data as any).content;
    }

    if (Array.isArray(data)) return data;

    const possibleArray = (data as any).users || (data as any).items;
    return Array.isArray(possibleArray) ? possibleArray : [];
  });


  totalPages = computed(() => {
    const data = this.userResource.value() as any;
    return data?.totalPages ?? 0;
  });

  nextPage() {
    if (this.currentPage() < this.totalPages() - 1) {
      this.currentPage.update(p => p + 1);
    }
  }

  prevPage() {
    if (this.currentPage() > 0) {
      this.currentPage.update(p => p - 1);
    }
  }

  toggleStatus(_user: any) {
    if (_user.deleted === true) {
      this._userApi.activate(Number(_user.roleId), _user.id).subscribe({
        next: () => {
          console.log('Usuário ativado');
          this.refreshTrigger.update(v => v + 1);
        },
        error: (err) => console.error('Erro ao ativar usuário', err)
      });
    } else {
      this._userApi.deactivate(Number(_user.roleId), _user.id).subscribe({
        next: () => {
          console.log('Usuário desativado');
          this.refreshTrigger.update(v => v + 1);
        },
        error: (err) => console.error('Erro ao desativar usuário', err)
      });
    }
  }

  deleteUser(userId: number) {
    if (confirm('Tem certeza que deseja excluir este usuário?')) {
      console.log('Excluindo usuário com ID:', userId);
      this._userApi.delete(userId).subscribe({
        next: () => {
          console.log('Usuário excluído');
          this.refreshTrigger.update(v => v + 1);
        },
        error: (err) => console.error('Erro ao excluir usuário', err)
      });
    }
  }

  isLoading = () => this.userResource.isLoading();
  hasError = () => !!this.userResource.error();
}
