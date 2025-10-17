import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class QuizzService {

  constructor(private http: HttpClient) { }
  public quizz(){
    return this.http.get(`${baseUrl}/Quizz/`);
  }
  public addQuizz(quizz:any){
    return this.http.post(`${baseUrl}/Quizz/`,quizz);
  }
  public deleteQuizz(qid:any){
    return this.http.delete(`${baseUrl}/Quizz/${qid}`);
  }
  public getQuizz(qid:any){
    return this.http.get(`${baseUrl}/Quizz/${qid}`);
  }
  public updateQuizz(quizz:any){
    return this.http.put(`${baseUrl}/Quizz/`,quizz);
  }
  public getQuizzesOfCategory(cid:any){
    return this.http.get(`${baseUrl}/Quizz/category/${cid}`);
  }
}
