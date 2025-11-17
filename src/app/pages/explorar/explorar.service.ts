import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ExplorarService {
  constructor(private http: HttpClient) {}

  getRestaurants() {
    return this.http.get('http://localhost:3001/restaurant');
  }
}
