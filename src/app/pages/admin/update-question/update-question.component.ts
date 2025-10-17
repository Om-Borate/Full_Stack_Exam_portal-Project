import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { QuestionsService } from '../../../services/questions.service';

interface Question {
  quesId: string;
  content: string;
  option1: string;
  option2: string;
  option3: string;
  option4: string;
  answer: string;
}
@Component({
  selector: 'app-update-question',
  templateUrl: './update-question.component.html',
  styleUrls: ['./update-question.component.css']
})
export class UpdateQuestionComponent implements OnInit{
  public questionForm!: FormGroup;

  question: Question = {
    quesId: '',
    content: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    answer: ''
  };
  constructor(public _question:QuestionsService,private fb:FormBuilder,private _route:ActivatedRoute){}
  ngOnInit(): void {
    let quesId = this._route.snapshot.paramMap.get('quesId');
    this._question.getQuestionsOfQuiz(quesId).subscribe(
      (data:any)=>{
        this.question = data;
        console.log(this.question);
      },
      (error)=>{
        console.log(error);
      }
    );
  }
  updateData() {
    this._question.updateQuestion(this.question).subscribe(
      (data:any)=>{
        console.log(data);
      },
      (error)=>{
        console.log(error);
      }
    );
  }

}
