import { Component } from '@angular/core';
import { Child } from "../child/child";

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {

  // variabile di istanza
  name: string;
  array: number[];

  constructor() {

    this.name = "hello";
    this.array = [1, 2, 3];

  }

  receiveMessage(mymessage: string) {

    console.log(mymessage);

  }




}
