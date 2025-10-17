import { Component, OnInit } from '@angular/core';
import { QuizzService } from '../../../services/quizz.service';
import { Router } from 'express';
import Swal from 'sweetalert2';

interface Quizz {
  title: string;
  description: string;
  maxMarks: string;
  numberofQuestions: string;
  qid: number;
}
@Component({
  selector: 'app-add-quizz',
  templateUrl: './add-quizz.component.html',
  styleUrl: './add-quizz.component.css'
})
export class AddQuizzComponent implements OnInit{
quizz: Quizz[] = [];
 constructor(public _quizz:QuizzService ){}
ngOnInit(): void {
    this._quizz.quizz().subscribe((data:any)=>{
      this.quizz=data;
      console.log(this.quizz);
    },
    (error)=>{
      console.log(error);
    }
    )
}
 deleteQuizz(qid:any){

    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        this._quizz.deleteQuizz(qid).subscribe(
          (data:any)=>{
            this.quizz=this.quizz.filter((quizz)=>quizz.qid!=qid)
            Swal.fire(
              'Deleted!',
              'Your file has been deleted.',
              'success'
            )
          },
          (error)=>{
            Swal.fire("Error","Error in deleting quizz","error"); 
          }
        )
      }
    })
  }
}
