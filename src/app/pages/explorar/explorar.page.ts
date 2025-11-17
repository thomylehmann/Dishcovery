import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; 
import { ExplorarService } from './explorar.service';

type Restaurant = {
  id: string;
  name: string;
  image: string;
};

@Component({
  selector: 'app-explorar',
  templateUrl: './explorar.page.html',
  styleUrls: ['./explorar.page.scss'],
})
export class ExplorarPage implements OnInit {
  

  restaurants: Restaurant[] = [];

  
  filteredRestaurants = [...this.restaurants];

  constructor(
    private router: Router,
    private explorarService: ExplorarService
  ) {} 
  ngOnInit(): void {
    this.explorarService.getRestaurants().subscribe((restaurants: any) => {
      this.restaurants = restaurants;
      this.filteredRestaurants = [...this.restaurants];
    });
  }

  
  searchRestaurants(event: any) {
    const searchTerm = event.target.value.toLowerCase();
    this.filteredRestaurants = this.restaurants.filter((restaurant) =>
      restaurant.name.toLowerCase().includes(searchTerm)
    );
  }

  
  goToDetails(id: string) {
    console.log(`Navegando a detalles del restaurante con ID: ${id}`); 
    this.router.navigate([`/detalles/${id}`]); 
  }
}
