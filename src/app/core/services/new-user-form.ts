import { Injectable } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";


@Injectable({
    providedIn: 'root',
})
export class NewUserForm {
    private readonly newUserForm = new FormGroup({
        user: new FormGroup({
            username: new FormControl('', [Validators.required]),
            fullName: new FormControl('', [Validators.required]),
            email: new FormControl('', [Validators.required, Validators.email]),
            roleId: new FormControl('', [Validators.required]),
            deleted: new FormControl(false, [Validators.required]),
        }),
    });

    get newUserFormGroup() {
        return this.newUserForm.get('user') as FormGroup;

    }


}