import { CurrencyPipe, DatePipe, JsonPipe, LowerCasePipe, UpperCasePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TruncatePipe } from './pipe/truncate-pipe';

@Component({
  selector: 'app-root',
  imports: [UpperCasePipe, LowerCasePipe, DatePipe, JsonPipe, CurrencyPipe],
  providers: [TruncatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  name: string;
  today: string;
  employee: any;
  price: number;
  toTruncate: string;

  // constructor injection
  constructor(private truncatePipe: TruncatePipe) {

    this.name = "Mario Rossi";
    this.today = '2026-01-01';

    // Javascript Object (object literal)
    this.employee = {


      passportNumber: "1028A",
      name: "myname"

    }

    this.price = 1234.78

    this.toTruncate = this.truncatePipe.transform("helloHelloHello");


  }



}
