









import { Injectable } from "@angular/core";

@Injectable({ providedIn: "root" })
export class StorageService {
    getVal(key:string): string {
        return window.localStorage[key];
    }

    setVal(key:string, val:any): void {
        window.localStorage[key] = val;
    }

    destroyVal(key:string): void {
        window.localStorage.removeItem(key);
    }
}