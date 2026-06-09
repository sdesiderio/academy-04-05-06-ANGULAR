import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-rform',
  imports: [ReactiveFormsModule],
  templateUrl: './rform.html',
  styleUrl: './rform.css',
})
export class Rform implements OnInit {

  // FormGroup è l'API da usare per le reactiveForms
  userForm!: FormGroup;


  // Injection nel costruttore di FormBuilder
  constructor(private fb: FormBuilder) {

  }

  
  ngOnInit(): void {

    // il FormBuilder iniettato nel costruttore viene utilizzare per creare la form
    this.userForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      age: ['']
    });

  }

  // metodo che verrà invocato sul pulsante di submit della form (rform.html)
  onSubmit(): void {
    if (this.userForm.valid) {
      console.log('Form Data:', this.userForm.value);

    } else {
      this.userForm.markAllAsTouched(); // mostra errori se il form non è valido
    }
  }


  get firstName() { return this.userForm.get('firstName'); }
  get lastName() { return this.userForm.get('lastName'); }
  get email() { return this.userForm.get('email'); }
  get age() { return this.userForm.get('age'); }



}
