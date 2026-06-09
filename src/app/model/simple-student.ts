import { Student } from "./student";

export class SimpleStudent extends Student {


    override study(): string {

        return "only studies";
    }




}