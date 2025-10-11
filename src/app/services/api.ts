

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


@Injectable({
  providedIn: 'root'
})

export class ApiService {

  private baseUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) { }

  getResult(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/api/result`);
  }  
  
  // getProjects(): Observable<any[]> {
  //   return this.http.get<any[]>(`${this.baseUrl}/api/projects`);
  // }
  // getPersonalOwn(): Observable<any[]> {
  //   return this.http.get<any[]>(`${this.baseUrl}/api/personal-own`);
  // }  
  
  // getContactMe(): Observable<any[]> {
  //   console.log(this.http.get<any[]>(`${this.baseUrl}/api/contact-me`))
  //   return this.http.get<any[]>(`${this.baseUrl}/api/contact-me`);
  // }
}














  
  export const personalOwn ={
    own: {
      nameOwn:"Jorge Luis Ordóñez Morales",
      profession: " Fullstack Developer ",
      label:"Passionate about innovation and continuous learning",
      
    },
    web: {
      nameWeb:"Alocraise",
    
    }
    
  }

//  export const contactMe:any[]=[
//   ["E-mail", "mailto:alocraise@gmail.com" ],
//   ["Teléfono", "tel:+34608457312", ],
//   ["Linkedin", "https://www.linkedin.com/in/jorge-luis-ord%C3%B3%C3%B1ez-morales-a1b565256/"],
//  ]