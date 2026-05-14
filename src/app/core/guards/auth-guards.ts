import { inject } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivateFn, GuardResult, MaybeAsync, Router, RouterStateSnapshot } from "@angular/router";
import { UserTokenStore } from "../services/user-token-store";


export const authGuard: CanActivateFn = (
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
): MaybeAsync<GuardResult> => {
    const router = inject(Router);
    const tokenStore = inject(UserTokenStore);

    const loginRoute = router.createUrlTree(['/auth/login']);


    if (!tokenStore.hasToken()) {
        return loginRoute;
    }

    if (tokenStore.isTokenExpired()) {

        tokenStore.removeToken();

        return loginRoute;
    }

    return true;

};
