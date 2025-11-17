import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DetallesService } from './detalles.service';

@Component({
  selector: 'app-detalles',
  templateUrl: './detalles.page.html',
  styleUrls: ['./detalles.page.scss'],
})
export class DetallesPage implements OnInit {
  restaurant: any;
  isFavorite: boolean = false; 

  constructor(
    private route: ActivatedRoute,
    private detallesService: DetallesService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id'); 
    this.detallesService.getRestaurant(id!).subscribe((restaurant: any) => {
      this.restaurant = {
        ...restaurant,
        schedule: {
          from: restaurant.schedule_from,
          to: restaurant.schedule_to,
        },
        prices: {
          old: restaurant.old_price,
          current: restaurant.current_price,
        },
      };
    });
  }

  
  toggleFavorite() {
    if (this.isFavorite) {
      this.isFavorite = false; 
      console.log(`${this.restaurant.name} desmarcado como favorito`);
    } else {
      this.isFavorite = true; 
      console.log(`${this.restaurant.name} marcado como favorito`);
    }
  }

  comprar() {
    console.log(`Comprando ${this.restaurant.name}`);
  }
}
