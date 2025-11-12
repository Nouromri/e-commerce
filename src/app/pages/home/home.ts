import { Component } from '@angular/core';
import { ProductCard } from "../../components/product-card/product-card";
import { SliderComponent } from './slider/slider-component';

@Component({
  selector: 'app-home',
  imports: [ProductCard, SliderComponent],
  standalone : true,
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class Home {

}
