import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Person } from './model/person';
import { Student } from './model/student';
import { SimpleStudent } from './model/simple-student';
import { WorkerStudent } from './model/worker-student';
import { Teacher } from './model/teacher';
import { JavaTeacher } from './model/java-teacher';
import { MicrosoftTeacher } from './model/microsoft-teacher';
import { User } from './model/user';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


  // reference
  person: Person;

  // POLIMORFISMO
  simpleStudent: Student;
  workerStudent: Student;

  simpleStudentStudy: string;
  simpleStudentTakeExams: string;
  workerStudentStudy: string;
  workerStudentTakeExams: string;

  javaTeacher: Teacher;
  microsoftTeacher: Teacher;

  jtExpLanguage: string;
  jtExpFW: string;
  jtExpArc: string;
  mtExpLanguage: string;
  mtExpFW: string;
  mtExpArc: string;

  user: User;


  protected readonly title = signal('app');

  /*
  Ogni volta che viene eseguita una Component da Node.JS viene
  automaticamente invocato il costruttore della Component
  */
  constructor() {


    this.person = new Person("Mario", "Rossi", 23);

    this.simpleStudent = new SimpleStudent();
    this.workerStudent = new WorkerStudent();

    /*
    menoriazziamo all'interno di variabili di tipo string i valori ritornati
    dai metodi

    Tali variabili saranno interpolate {{}} nel template html (app.html)
    per farle visualizzare in pagina
    */

    // LOOSE COUPLING
    this.simpleStudentStudy = this.simpleStudent.study(); // only studies
    this.simpleStudentTakeExams = this.simpleStudent.takeExams(); // takeExams
    this.workerStudentStudy = this.workerStudent.study(); // studies and works
    this.workerStudentTakeExams = this.workerStudent.takeExams(); // takeExams

    // POLIMORFISMO reference di tipo Interfaccia Padre e Oggetti Figlio
    this.javaTeacher = new JavaTeacher();
    this.microsoftTeacher = new MicrosoftTeacher();


    // JavaTeacher
    this.jtExpLanguage = this.javaTeacher.explainsLanguage();
    this.jtExpFW = this.javaTeacher.explainsFramework();
    this.jtExpArc = this.javaTeacher.explainsArchitecture();
    // MicrosoftTeacher
    this.mtExpLanguage = this.microsoftTeacher.explainsLanguage();
    this.mtExpFW = this.microsoftTeacher.explainsFramework();
    this.mtExpArc = this.microsoftTeacher.explainsArchitecture();

    /*
    tipizzazione di un live object Javascript (object literal)
    con una variabile di tipo interfaccia

    Ciò rende possibile popolare oggetti semplicamente
    tramite interfacce che hanno la struttura desiderata
    degli oggetti stessi

    */
    this.user = {

      username: "myusername",
      password: "mypassword"


    }


  }


}
