import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  readonly apiUrl = environment.apiUrl;
  constructor(private http: HttpClient) { }

  AddData(Data: any): Observable<any>{
    return this.http.post(this.apiUrl+'/UserData', Data);
  }

  UpdateData(id: any, Data: any): Observable<any>{
    return this.http.put(this.apiUrl+'/UserData/' + id, Data);
  }

  GetData(): Observable<any>{
    return this.http.get(this.apiUrl + '/UserData');
  }

  GetDetailById(id: any): Observable<any>{
    return this.http.get(this.apiUrl + '/UserData/' + id);
  }

  DeleteData(id: any): Observable<any>{
    return this.http.delete(this.apiUrl + '/UserData/' + id);
  }
}
