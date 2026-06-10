import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Task } from '../../model/task';
import { TaskService } from '../../service/task';
import { RouterModule, RouterLink, Route, Router } from '@angular/router';

@Component({
  selector: 'app-tasks-list',
  imports: [RouterModule],
  templateUrl: './tasks-list.html',
  styleUrl: './tasks-list.css',
})
export class TasksList implements OnInit {

  /*
  Questa Component invocherà il metodo findAll
  della Classe Service e inserirà i dati ritornati
  dal findAAll all'interno di un array
  */

  tasks: Task[] = [];

  //tasks = signal<Task[]>([]);

  constructor(
    private service: TaskService,
    private router: Router,
    private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {

    this.findAll();

  }


  // metodo che invoca il metodo findAll() del Service
  findAll(): void {

    /*
    Pattern Publish-Subscribe
    Observable implementa il patter Publish-Subscrive
    Observable rappresenta il Publisher (chi pubblica l'evento ---->>>> risultato ritornato dall'API Rest)
    Il Subscriber è chi si 'prenota' per consumare l'evento (Component)
    Il Subscriber consuma l'evento in modalità asincrona (la sottoscrizione non è bloccante)
    */
    this.service.findAll().subscribe({

      // stato : resolved (risultato ritornato dall'API Rest)
      next: (data) => {

        console.log("Data from server " + data);
        this.tasks = data;
        this.cdr.detectChanges();

      },
      error: (err) => { // stato: error

        console.log('Error', err);
      }

    });

  }

  remove(id: number) {


    if (confirm('Are you sure to remove the task?')) {

      this.service.remove(id).subscribe({

        next: () => {

          this.tasks = this.tasks.filter(t => t.id !== id);
          this.cdr.detectChanges();

        },
        error: (err) => {

          console.log('Error ' + err);

        }

      });

    }


  }


}
