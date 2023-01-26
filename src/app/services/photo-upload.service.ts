import { Injectable } from "@angular/core";
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class PhotoUploadService {
    constructor(private http: HttpClient){
    }

    checkPhotoType(formData: any): Observable<any> {
        return this.http.post('http://localhost:5002/type-check', formData)

    }


    


}
