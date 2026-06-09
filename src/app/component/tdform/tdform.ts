import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../../model/user';

@Component({
  selector: 'app-tdform',
  imports: [CommonModule, FormsModule],
  templateUrl: './tdform.html',
  styleUrl: './tdform.css',
})
export class Tdform implements OnInit {



  /*
  inizializzazione dell'oggetto User che verrà poi
  popolato realmente dalla Form nel template
  Al caricamento della form i campi sono vuoti
  per cui l'oggetto viene inizializzato senza valori
  */
  user: User = new User('', '', '', 0);



  ngOnInit(): void {

    this.user.age = 29;

  }



  /*
  questo metodo verrà invocato sul pulsante di submit
  della form (tdform.html)
  Nel cao di template driven form si passa in input
  al metodo un oggetto di tipo NgForm
  L'oggetto NgForm verrà valorizzato al click sul
  pulsante di submit con tutto il contenuto della
  form
  */
  onSubmit(form: NgForm) {

    if (form.valid) {
      // form.value rappresenta tutto il contenuto della form
      console.log('Dati inviati con successo!', form.value);

    } else {
      console.log('Il form non è valido. Controlla i campi.');
    }
  }





}
