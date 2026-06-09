import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {

  @Input() myname!: string;
  @Input() myarray!: number[];
  @Output() mymessage = new EventEmitter<string>();


  sendMessage() {
    
    this.mymessage.emit("child");

  }




}
