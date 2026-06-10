import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { TaskService } from '../../service/task';
import { Task } from '../../model/task';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasks-form',
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './tasks-form.html',
  styleUrl: './tasks-form.css',
})
export class TasksForm implements OnInit {

  task: Task = { title: '', completed: false }
  isEditMode = false;

  constructor(
    private service: TaskService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef

  ) { }


  ngOnInit(): void {

    // recupero di un elemento dalla rotta di navigazione corrente
    const id = Number(this.route.snapshot.params['id']);
    if (id) {

      this.isEditMode = true;

      this.service.findById(id).subscribe({

        next: (data) => {

          this.task = data;
          console.log(this.task);
          this.cdr.detectChanges();

        },

        error: (err) => {

          console.log('Error ' + err);

        }

      });

    }

  }

  saveOrUpdate() {

    const request = this.isEditMode
      ? this.service.update(this.task)
      : this.service.save(this.task)

    request.subscribe({

      next: () => this.router.navigate(['/tasks']),
      error: (err) => alert("Save or update error")

    });

  }

}
