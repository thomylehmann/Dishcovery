import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DetallesService {
  constructor(private http: HttpClient) {}

  getRestaurant(id: string) {
    return this.http.get(`http://localhost:3001/restaurant/${id}`);
  }
}
