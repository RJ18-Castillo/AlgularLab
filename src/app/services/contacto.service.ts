import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contacto } from '../models/contacto';

@Injectable({
  providedIn: 'root'
})
export class ContactoService {

  private apiUrl = 'http://localhost:5264/api/contacto';

  constructor(private http: HttpClient) { }

  obtenerContactos(): Observable<Contacto[]> {

    const headers = new HttpHeaders({
      'x-api-key': '123456'
    });

    return this.http.get<Contacto[]>(
      this.apiUrl,
      { headers }
    );
  }
}