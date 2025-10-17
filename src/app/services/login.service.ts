import { HttpClient } from '@angular/common/http';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import baseUrl from './helper';
import { publicDecrypt } from 'node:crypto';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
public loginStatusSubject = new BehaviorSubject<boolean>(this.isLoggedIn());

  //Compute browser environment dynamically to work with hydration/SSR
  private get isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }
   private userSubject: BehaviorSubject<any | null> = new BehaviorSubject<any | null>(null);
   public readonly user$: Observable<any | null> = this.userSubject.asObservable();
  

  constructor(private http:HttpClient,@Inject(PLATFORM_ID) private platformId: Object) {
    if (this.isBrowser) {
      const existing = this.getUser();
      if (existing) {
        this.userSubject.next(existing);
      }
    }
  }
    public checkUser(login:any){
    return this.http.post(`${baseUrl}/user/login`,login);
  }
  //get Current user details
  public getCurrentUser(){
    return this.http.get(`${baseUrl}/user/current-user`);
  }
  //login user: set token in local storage
  public loginUser(token:any){
      if (this.isBrowser) {
        localStorage.setItem('token', String(token ?? ''));
        console.log(token)
        console.log("Is browser:", this.isBrowser);
      }
    return true;
  }

//   //isLoggedIn: user is logged in or not
  public   isLoggedIn(): boolean {
    if (!this.isBrowser) return false;
    console.log("Is browser:", this.isBrowser);
    const token = localStorage.getItem('token');
    if (token == undefined || token == '' || token == null) {
      return false;
    }
    return !!localStorage.getItem('token');
  }


//   //logout: remove token from local storage
  public logout(){
      if (this.isBrowser) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
      this.userSubject.next(null);
    return true;
  }
//   //get token
  public getToken(){
    if (!this.isBrowser) return null;
    console.log("Is browser:", this.isBrowser);
    return localStorage.getItem('token');
  }
//   //set user details
  public setUser(user:any){
      if (this.isBrowser) {
       const local = localStorage.setItem('user',JSON.stringify(user));
      }
      this.userSubject.next(user ?? null);
  }
//   //get user details
 public getUser(): any | null {
  if (this.isBrowser) {
    console.log("Is browser:", this.isBrowser);
    try {
    const userStr = localStorage.getItem('user');
    if (userStr!=null) {
      console.log("Retrieved user from localStorage:", userStr);
      return JSON.parse(userStr);
    }
  } catch (e) {
    console.error("Error parsing user from localStorage", e);
  }
  } else {
    return null;
  }
}

//get user role
public getUserRole(): string | null {
  const user = this.getUser();
  if (user && Array.isArray(user.authorities)) {
     const roleObj = user.authorities.find((auth: any) => auth?.authority);
     console.log("User role object:", roleObj);
     return roleObj?.authority ?? null;
   }
   return null;
 }
  }