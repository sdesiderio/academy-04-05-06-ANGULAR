import { Component, ComponentRef, signal, TemplateRef, ViewChild, ViewContainerRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Lifecycle } from "./component/lifecycle/lifecycle";
import { New } from './component/new/new';

@Component({
  selector: 'app-root',
  imports: [Lifecycle],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


  value!: string

  @ViewChild('container', { read: ViewContainerRef })
  container!: ViewContainerRef;
  componentRefs: ComponentRef<New>[] = [];

  changeValue() {


    this.value = "update " + Math.random();
  }


  createComponent() {
    const ref = this.container.createComponent(New);
    this.componentRefs.push(ref);
  }

  destroyComponent() {
    this.componentRefs.forEach(ref => ref.destroy());
    this.componentRefs = [];
  }

}
