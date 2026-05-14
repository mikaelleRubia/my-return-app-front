import { HttpErrorResponse } from "@angular/common/http";

export const setErrorMessageRegister = (error: Error | undefined) => {
    const cause = error as HttpErrorResponse;
    if (!cause) {
        return '';
    }
    if (cause?.status === 409) {
        return 'E-mail já cadastrado.';
    }
    if (cause?.status === 0) {
        return 'Sem conexão com a internet ou servidor offline.';
    }
    if (cause.error?.message) {
        return cause.error.message as string;

    }
    return 'Erro inesperado';

};