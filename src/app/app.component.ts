import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchDropdownComponent } from './search-dropdown/search-dropdown.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SearchDropdownComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'new-features';
}
