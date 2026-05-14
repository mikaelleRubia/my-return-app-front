import { ActivatedRouteSnapshot, CanActivateFn, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from "@angular/router";
import { inject } from "@angular/core";
import { UserTokenStore } from "../services/user-token-store";
import { UserApi } from "../services/user-api";


export const adminGuard: CanActivateFn = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
): MaybeAsync<GuardResult> => {
    const userApi = inject(UserApi);

    const tokenStore = inject(UserTokenStore);
    const router = inject(Router);

    const payload = tokenStore.getPayload();

    if (
        payload?.role === 'ADMIN' ||
        payload?.role === 'MASTER'
    ) {
        console.log("aqui", payload);
        return true;
    }
    console.log("aqui2", payload);
    return router.createUrlTree(['/dashboard']);

};