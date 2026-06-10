/*
Implementermo una Classe Service che tramite API HttpClient
farà delle chiamate REST verso TaskController
HttpClient espone metodi come post,get,put e tutti questi metodi
ritornano un oggetto chiamato Observable (RxJS)
Gli Observable riescono a mappare i dati provenienti dalle API Rest
semplicemente tramite modelli che vengono rappresentati da Interfacce
*/

export interface Task {


    /*
    '?' -> optional chainig (variabile opzionale)
    */
    id?: number;
    title: string;
    completed: boolean;



}