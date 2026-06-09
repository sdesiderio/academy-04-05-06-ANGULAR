import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tdform } from "./component/tdform/tdform";
import { Rform } from "./component/rform/rform";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Tdform, Rform],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-forms');
}
