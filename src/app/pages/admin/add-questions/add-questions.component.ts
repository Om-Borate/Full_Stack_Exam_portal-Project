import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuestionsService } from '../../../services/questions.service';
import Swal from 'sweetalert2';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-questions',
  templateUrl: './add-questions.component.html',
  styleUrls: ['./add-questions.component.css']
})
export class AddQuestionsComponent implements OnInit{
    public questionForm!:FormGroup;
  qId:any;
  question:any={
    quiz:{},
    content:'',
    option1:'',
    option2:'',
    option3:'',
    option4:'',
    answer:'',
  };
  constructor(private _route:ActivatedRoute,private _question:QuestionsService,private fb:FormBuilder){}
  ngOnInit(): void {
    this.qId = this._route.snapshot.paramMap.get('qid');
    this.question.quiz['qid']=this.qId;

    this.questionForm = this.fb.group({
      quizz:this.qId,
      content:['',Validators.required],
      option1:['',Validators.required],
      option2:['',Validators.required],
      option3:['',Validators.required],
      option4:['',Validators.required],
      answer:['',Validators.required],
    });
  }
  formSubmit() {
    if (this.questionForm.invalid) {
      return;
    }
    // Ensure quizz is nested object
    const payload = { ...this.questionForm.value, quizz: { qid: Number(this.qId) } };
    this._question.addQuestion(payload).subscribe(
      (data: any) => {
        Swal.fire('Success', 'Question added successfully', 'success');
        this.questionForm.reset();
      },
      (error) => {
        console.log(error);
        Swal.fire('Error', 'Error in adding question', 'error');
      }
    );
    console.log(payload);
  }

}
