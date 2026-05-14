
import { HttpClient, HttpParams } from "@angular/common/http"
import { inject, Injectable } from "@angular/core"
import { IUserTokenSucessAuthResponse } from "../../shared/models/user-token-sucess-auth-response"
import { IUserLoginSucessResponse } from "../../shared/models/user-login-sucess-response";
import { UserTokenStore } from './user-token-store';
import { tap } from "rxjs";
import { IUserSucessResponse } from "../../shared/models/user-sucess-response";

@Injectable({
    providedIn: 'root',
})
export class UserApi {
    private readonly _httpClient = inject(HttpClient)
    private readonly _userTokenStore = inject(UserTokenStore)


    validateToken() {
        return this._httpClient.get<IUserTokenSucessAuthResponse>(
            'http://localhost:8080/api/v1/auth/validate-token',
        );
    }

    login(email: string, password: string) {
        return this._httpClient.post<IUserLoginSucessResponse>('http://localhost:8080/api/v1/auth/login', {
            email,
            password
        }).pipe(tap((loginResponse) => this._userTokenStore.saveToken(loginResponse.token)));
    }

    register(username: string, email: string, password: string, fullName: string, roleId: number) {
        return this._httpClient.post<void>('http://localhost:8080/api/v1/users/register', {
            username,
            email,
            password,
            fullName,
            roleId
        });
    }

    userAll(page: number, size: number, direction: string = 'ASC') {
        const params = new HttpParams()
            .set('page', page.toString())
            .set('size', size.toString())
            .set('direction', direction);

        return this._httpClient.get<any>(
            'http://localhost:8080/api/v1/users',
            { params }
        );
    }

    loadUser(idUser: number) {
        return this._httpClient.get<IUserSucessResponse>(
            `http://localhost:8080/api/v1/users/${idUser}`
        );
    }

    updateUser(username: string, email: string, fullName: string, idUser: number) {
        return this._httpClient.put<void>(`http://localhost:8080/api/v1/users/${idUser}`, {
            username,
            email,
            fullName,
        });
    }

    updateRole(roleId: number, idUser: number) {
        return this._httpClient.patch<void>(`http://localhost:8080/api/v1/users/${idUser}/role`, {
            roleId,
        });
    }

    deactivate(roleId: number, idUser: number) {
        return this._httpClient.patch<void>(`http://localhost:8080/api/v1/users/${idUser}/deactivate`, {
            roleId,
        });
    }

    activate(roleId: number, idUser: number) {
        return this._httpClient.patch<void>(`http://localhost:8080/api/v1/users/${idUser}/activate`, {
            roleId,
        });
    }

    delete(idUser: number) {
        return this._httpClient.delete<void>(`http://localhost:8080/api/v1/users/${idUser}`);
    }

}