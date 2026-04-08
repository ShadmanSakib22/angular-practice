import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Counter } from '../../components/counter/counter';

@Component({
  selector: 'app-home',
  imports: [FormsModule, Counter],
  templateUrl: './home.html',
})
export class Home {
  searchQuery = model(''); // Model is for two-way data binding with the input field in the template
}
