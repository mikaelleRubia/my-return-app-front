export interface IUserLoginSucessResponse {
    token: string;
    user: {
        id: Number;
        email: string;
        fullName: string;
        role: string;
    }

}