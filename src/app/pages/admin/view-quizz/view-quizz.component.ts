import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { QuizzService } from '../../../services/quizz.service';
import { CategoryService } from '../../../services/category.service';
import Swal from 'sweetalert2';

interface Quizz {
  cid: number;
  title: string;
}

@Component({
  selector: 'app-view-quizz',
  templateUrl: './view-quizz.component.html',
  styleUrl: './view-quizz.component.css'
})


export class ViewQuizzComponent implements OnInit{
  public quizzForm!:FormGroup;
  quizz: Quizz[] = [];
  constructor(public fb:FormBuilder,private _quizz:QuizzService,private category:CategoryService){}
  
  ngOnInit(): void {
    this.quizzForm=this.fb.group({
      title:['',Validators.required],
      description:['',Validators.required],
      maxMarks:['',Validators.required],
      numberofQuestions:['',Validators.required],
      active:true,
      category:['',Validators.required]  
    });
      this.category.categories().subscribe(
      (data: any) => {
        this.quizz = data;
        console.log(this.quizz);
      },
      (error) => {
        console.log(error);
        Swal.fire('Error !!', 'Error in loading data from server', 'error');
      });
  }
  onSubmit(){
    if(this.quizzForm.valid){
      // Before sending, transform the form value:
      const formValue = { ...this.quizzForm.value };
      formValue.category = { cid: formValue.category };
      this._quizz.addQuizz(formValue).subscribe(
        (data:any)=>{
          Swal.fire("Quizz Added Successfully","Quizz added successfully","success");
          console.log(data);
        },
    (error)=>{
      Swal.fire("Error","Something went wrong","error");
      console.log(error)
      console.log(this.quizzForm.value);
    }
  );
    }
  }
 
}
