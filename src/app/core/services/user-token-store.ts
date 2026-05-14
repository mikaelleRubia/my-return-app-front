import { Injectable } from "@angular/core"
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
    sub: string;
    role: string;
    exp: number;
}

@Injectable({
    providedIn: 'root',
})
export class UserTokenStore {
    private readonly TOKEN_KEY = 'auth-token';


    saveToken(token: string) {
        localStorage.setItem(this.TOKEN_KEY, token);
    }

    getToken() {
        if (typeof window !== 'undefined') {

            const match = document.cookie.match(new RegExp('(^| )auth-token=([^;]+)'));
            if (match) return match[2];
            
            return localStorage.getItem(this.TOKEN_KEY);
        }
        return null;
    }

    removeToken() {
        localStorage.removeItem(this.TOKEN_KEY);

    }

    hasToken() {
        return !!this.getToken();

    }
    
    getPayload(): JwtPayload | null {
        const token = this.getToken();

        if (!token) {
            return null;
        }

        try {
            return jwtDecode<JwtPayload>(token);
        } catch {
            return null;
        }
    }

    isTokenExpired(): boolean {
        const payload = this.getPayload();

        if (!payload) {
            return true;
        }

        return payload.exp * 1000 < Date.now();
    }

}