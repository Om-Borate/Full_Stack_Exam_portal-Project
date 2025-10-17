import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class QuestionsService {

  constructor(private http: HttpClient) { }

  public getQuestionsOfQuiz(qid:any){
    return this.http.get(`${baseUrl}/Question/quizz/${qid}`);
  }
  //add question
  public addQuestion(question:any){
    return this.http.post(`${baseUrl}/Question/`,question);
  }
  //delete Question by id
  public deleteQuestion(quesId:any){
    return this.http.delete(`${baseUrl}/Question/${quesId}`);
  }
  public updateQuestion(question:any){
    return this.http.put(`${baseUrl}/Question/`,question);
  }
  public getQuestion(quesId:any){
    return this.http.get(`${baseUrl}/Question/${quesId}`);
  }
  public getQuestionsOfQuizForTest(qid:any){
    return this.http.get(`${baseUrl}/Question/question/${qid}`);
  }
}
