import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../model/task';


/*
Ogni classe Service (decorata con @Injectable/@Service)
può essere iniettata tramite DI in qualsiasi
Component dell'applicazione
providedIn: 'root'-->>> tutte le Component dell'applicazione
utilizzeranno la stessa istanza del Service

*/
@Injectable({
  providedIn: 'root',
})
export class TaskService {


  // endpoint dell'API Rest da consumare (@RequestMapping api/tasks)
  private apiUrl = 'http://localhost:8080/api/tasks';

  // questa Classe per consumeare le operazione REST usa HttpClient (API Angular)--->>>iniettabile

  // HttpClient DI Injection
  constructor(private http: HttpClient) { }

  /*
  Tutti i metodi di HttpClient restituiscono
  Observable (API RxJS) 
  Observal è asincroma quindi non bloccante
  come la Promise Javascript (fetch, async await)
  Rispetto alla Promise ha dei vantaggi come la
  possibilità di utilizzare operatori funzionali particolamente
  potenti (flatMap, swithcMap)

  Observable converte automaticamente JSON in Oggetti
  Typescript e viceversa
  */


  // serve a consumare @GetMapping findAll
  findAll(): Observable<Task[]> {

    // GET http://localhost:8080/api/tasks
    return this.http.get<Task[]>(this.apiUrl);

  }

  findById(id: number): Observable<Task> {

    // GET http://localhost:8080/api/tasks/{id}
    return this.http.get<Task>(`${this.apiUrl}/${id}`);

  }

  save(task: Task): Observable<Task> {

    // post passa anche un oggetto Typescript che viene convertito in JSON
    // POST http://localhost:8080/api/tasks
    return this.http.post<Task>(this.apiUrl, task);

  }

  update(task: Task): Observable<Task> {

    // post passa anche un oggetto Typescript che viene convertito in JSON
    // POST http://localhost:8080/api/tasks
    return this.http.put<Task>(this.apiUrl, task);

  }

  remove(id: number): Observable<void> {

    // DELETE http://localhost:8080/api/tasks/{id}
    return this.http.delete<void>(`${this.apiUrl}/${id}`);


  }



}
