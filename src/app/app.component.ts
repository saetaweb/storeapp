import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  // Otra forma de hacerlo, pero prefiero 
  // dejar el html en su archivo correspondiente
  //templateUrl: '<router-outlet/>', 


  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'storeapp';
}
