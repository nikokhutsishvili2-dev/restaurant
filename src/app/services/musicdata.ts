import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, switchMap, tap, throwError } from 'rxjs';
import { CartDish, Dish } from '../dataforms';

@Injectable({
  providedIn: 'root',
})
export class Musicdata {
  private apiUrl = 'https://692d89c7e5f67cd80a4be977.mockapi.io';


  private swaggerUrl = 'https://restaurant.stepprojects.ge/api/'
  constructor(private http: HttpClient) { }

  getProducts(): Observable<Dish[]> {
    return this.http.get<Dish[]>(`${this.swaggerUrl}Products/GetAll`);
  }

  getFavs(): Observable<CartDish[]> {
    return this.http.get<CartDish[]>(`${this.swaggerUrl}Baskets/GetAll`);
  }

  getMusicById(id: number): Observable<Dish> {
    return this.http.get<Dish>(`${this.apiUrl}/musics/${id}`);
  }

  sendToFav(dish:  {
        "quantity": number,
        "price": number,
        "productId": number
   }): Observable<Dish> {
    // 1.გამოიძახე ზედა ფუნქცია და გამოიტანე ყველაფერი
    return this.getFavs().pipe(
      // 2. შეამოწმოს სია და მოვაყოლოთ მოქმედებები დამაების ან ერორის ჩვენების
      switchMap(mus => {
        // შეამოწმოს ერთი მაინც თუა ისეთი სათაურით რაც გადმოვეცით
        const aris = mus.some(music => music.product.id === dish.productId);

        if (aris) {
          // თუ უკვე არის ერორი ამოაგდოს
          return throwError(() => new Error(" უკვე გაქვს შენახული."));
        }

        // თუ არგაქვს დაამატე
        return this.http.post<Dish>(`${this.swaggerUrl}Baskets/AddToBasket`, dish);
      })
    );
  }

  delMusic(id: number): Observable<number> {
    return this.http.delete<number>(`${this.apiUrl}/favs/${id}`);
  }



  private authUrl = 'https://api.everrest.educata.dev/auth/'
  signUp(body: {
    firstName: string,
    lastName: string,
    age: number,
    email: string,
    password: string,
    address: string,
    phone: string,
    zipcode: string,
    avatar: string,
    gender: string,
  }) {

   return this.http.post(`${this.authUrl}sign_up`, body)
  }


  signIn(credentials:{ email:string, password:string}){
      
    return this.http.post<{token:object}>(`${this.authUrl}sign_in`, credentials).pipe(
      tap(res => {
        localStorage.setItem('token', JSON.stringify(res))
        console.log(res)
      })
    )
  }

  getToken(){
        return  localStorage.getItem('token')
  }

  isLoggedIn():boolean{
    return  !!this.getToken()
  }

  logOut(){
     return  localStorage.removeItem('token')
  }

}

