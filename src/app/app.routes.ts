import { Routes } from '@angular/router';
import { TasksList } from './component/tasks-list/tasks-list';
import { TasksForm } from './component/tasks-form/tasks-form';

export const routes: Routes = [


    { path: '', redirectTo: 'tasks', pathMatch: 'full' },
    { path: 'tasks', component: TasksList }, // Caricamento diretto
    { path: 'task', component: TasksForm },  // Nuovo task
    { path: 'edit/:id', component: TasksForm }, // Modifica task
    { path: '**', redirectTo: 'tasks' }


];
