import { faker } from "@faker-js/faker";

export class randomData{

    static getfname(){
        return faker.person.firstName();
    }
     static getLastname(){
    return faker.person.lastName();
     }
     static getfullname(){
    return faker.person.fullName();
     }

      static getemail(){
    return faker.internet.email();
     } 
      static getphoneNo(){
    return faker.phone.number();
     }
      static getpassword(){
    return faker.internet.password();
     }
      static getrandomid(){
    return faker.string.uuid();
     }
}