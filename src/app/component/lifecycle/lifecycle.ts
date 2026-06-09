import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, ContentChild, DoCheck, ElementRef, Input, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  imports: [],
  templateUrl: './lifecycle.html',
  styleUrl: './lifecycle.css',
})
export class Lifecycle implements
  OnInit,
  OnChanges,
  DoCheck,
  AfterContentInit,
  AfterContentChecked,
  AfterViewInit,
  AfterViewChecked {

  count: number = 0;

  @Input() myValue!: string;


  /*
  Tramite decorator @ContentChild accettiamo la proiezione
  del contenuto dell'elemento HTML proiettato dalla Componente
  padre che aveva fato come alias all'elemento HTML contentRef
  */
  @ContentChild('contentRef') contentRef: ElementRef | undefined;

  /*
  Il decorator @ViewChild può essere usato per accedere dinamivamente
  al DOM della stessa component o di una Component figlia
  */
  @ViewChild('inputRef') input!: ElementRef;

  isFocused: boolean = false;


  /*
  FASE 1 del ciclo di vita di una Component
  Ogni volta che viene istanziata una Component
  viene di default invocato il Costruttore
  Ogni Component ha un costruttore implicito di default
  Usualmente nelle Applicazioni Angular si usa il Costruttore
  per valorizzare le variabili di istanza che poi saranno
  visualizzate nei template con Interpolation
  */
  constructor() {

    console.log("constructor");

  }


  /*
  FASE 2 del ciclo di vita di una Component
  Questo metodo viene esposto astratto nell'Interfaccia API
  OnChanges; viene sempre invocato; nel caso in cui vengano rilevati
  dei cambiamenti di variabili trasferite da una Componet Padre
  ad una Component figlia questo metodo è molto utile per tracciare
  i cambiamenti avvenuti grazie a changes: SimpleChangers
  */
  ngOnChanges(changes: SimpleChanges): void {

    console.log("ngOnChanges");
    console.log(changes);

  }


  /*
  FASE 3 del ciclo di vita di una Component
  tale metodo viene esposto astratto nell'Intrefaccia
  API OnInit; viene sempre invocato dietro le quinte, usualmente
  nelle Applicazioni Angular viene overridato per gestire il recupero
  di dati provenienti da API Rest e Back End in generale
  */
  ngOnInit(): void {


    console.log("ngOnInit")

  }


  /*
  FASE 4 del ciclo di vita di una Component
  Tale metodo viene esposto astratto dall'Interfaccia API
  DoCheck; tale metodo è utile per tracciare/rilevare i cambiamenti
  che si verificano sul DOM (template) della Component stessa
  in gergo tecnico Angular la FASE 4 viene usualmente chiamata
  Chenge Detection; questo metodo viene usualmente overridato nelle
  applicazioni Angular per verificare l'effettiva mole dei cambiamenti
  del DOM e per ottimizzare questa situazione nel caso di malfunzionamenti
  o soprattutto di azioni che si possono eliminare o di cui si vuole ridurre
  il tempo di esecuzione 
  */
  ngDoCheck(): void {

    console.log("ngDoCheck");


  }

  /*
  FASE 5 del ciclo di vita di una Component
  viene esposto astratto dall'Interfaccia API
  AfterContentInit; usualmente viene utilizzato
  nelle Applicazioni Angular per customizzare la 
  Content Projection effettuata da una Component Padre
  La Content Projection rappresenta un contenuto HTML
  ereditato/proiettato da una Component Padre; questo molto è molto utile
  quando più Component Figlie hanno la stessa struttura proiettata dal Padre
  ma ogni Component desidera personalizzare quella proiezione
  */
  ngAfterContentInit(): void {

    console.log('ngAfterContentInit: Il contenuto è stato proiettato');

    // Puoi manipolare l'elemento proiettato
    if (this.contentRef) {

      console.log('Contenuto proiettato:', this.contentRef.nativeElement);

      // Ad esempio, puoi modificare il colore del contenuto proiettato
      this.contentRef.nativeElement.style.color = 'blue';
    }

  }

  /*
  FASE 6 del ciclo di vita di una Component
  viene esposto astratto dall'Interfaccia API
  AfterContentChecked; può essere utile per aggiungere
  un contenuto dinamico alla proiezione effettuata da
  una Component Figlia; esempio di casistica:
  più Component Figlie ereditano la stessa proiezione
  dal Padre ma una o più Component Figlie hanno necessità
  di aggiungere contenuti rispetto al Padre
  */

  ngAfterContentChecked(): void {

    console.log('ngAfterContentChecked: Contenuto proiettato controllato');

    // Verifica se l'elemento non è stato già aggiunto
    if (this.contentRef) {
      // Aggiungi un nuovo elemento al contenuto proiettato
      const newElement = document.createElement('p');
      newElement.textContent = 'Aggiunto un nuovo paragrafo al contenuto proiettato!';
      this.contentRef.nativeElement.appendChild(newElement);

    }


  }

  /*
  FASE 7 del ciclo di vita di una Component
  Tale metodo viene esposto astratto dall'INterfaccia API
  AfterViewInit ed è utile per accedere al DOM
  tramite @ViewChild e in particolare per
  potere manipolare elementi del DOM stessa
  */
  ngAfterViewInit(): void {

    console.log('ngAfterViewInit');
    this.input.nativeElement.focus();
    this.isFocused = true;

  }

  /*
  FASE 8 del ciclo di vita di una Component
  Tale metodo viene esposto asstratto dall'Interfaccia AAPO
  AfterViewCheched ed è utile per verificare se e quanti accessi
  al DOM vengono effettuati all'interno dell'applicazione Angur;
  può essere molto utile per debuggare ed eventualmente ottimizzare
  gli accessi al DIOM
  */
  ngAfterViewChecked(): void {

    console.log('ngAfterViewChecked ' + this.isFocused);

  }

  increment() {

    this.count = this.count + 1;

  }

}















