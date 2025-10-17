import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuestionsService } from '../../../services/questions.service';
interface Question {
  quesId: number;
  content: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  answer: string;
}
@Component({
  selector: 'app-view-questions',
  templateUrl: './view-questions.component.html',
  styleUrls: ['./view-questions.component.css']
})
export class ViewQuestionsComponent implements OnInit{

  constructor(private _route: ActivatedRoute, private questionService: QuestionsService) { }
  qId:any;
  title:any;
  questions: Question[] = [];

  ngOnInit(): void {
    this.qId = this._route.snapshot.paramMap.get('qid');
    this.title = this._route.snapshot.paramMap.get('title');
    this.questionService.getQuestionsOfQuiz(this.qId).subscribe((data:any)=>{
      this.questions = data;
      console.log(this.questions);
    },
    (error)=>{
      console.log(error);
    }
    );
  }
  deleteQuestion(quesId:any){
    this.questionService.deleteQuestion(quesId).subscribe(
      (data:any)=>{
        this.questions = this.questions.filter((q) => q.quesId !== quesId);
        console.log(data);
      },
      (error)=>{
        console.log(error);
      }
    );
  }

}
