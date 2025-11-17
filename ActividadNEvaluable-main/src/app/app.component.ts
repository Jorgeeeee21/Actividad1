import { Component } from '@angular/core';
import { PresentacionComponent } from './presentacion/presentacion.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PresentacionComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'mi-proyecto'; // Puedes dejarlo, no se ve
}
