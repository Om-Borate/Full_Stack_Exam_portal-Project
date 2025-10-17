import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuizzService } from '../../../services/quizz.service';
import { CategoryService } from '../../../services/category.service';
import Swal from 'sweetalert2';
import { FormBuilder, FormGroup } from '@angular/forms';
interface Category {
  cid: number;
  title: string;
}
@Component({
  selector: 'app-update-quizz',
  templateUrl: './update-quizz.component.html',
  styleUrl: './update-quizz.component.css'
})
export class UpdateQuizzComponent implements OnInit{
  public quizzForm!: FormGroup;
  qId:any;
  quizz:any;
  categories:any;
  constructor(private route:ActivatedRoute,private _quizz:QuizzService,private _category:CategoryService,private fb:FormBuilder){} 
  

  ngOnInit(): void {
    this.qId = this.route.snapshot.paramMap.get('qid');
    // 1. Create the form first
    this.quizzForm = this.fb.group({
      title: [''],
      description: [''],
      maxMarks: [''],
      numberofQuestions: [''],
      active: true,
      category: ['']
    });

    // 2. Load quiz and patch the form
    this._quizz.getQuizz(this.qId).subscribe(data => {
      this.quizz = data;
      this.quizzForm.patchValue({
        title: this.quizz.title,
        description: this.quizz.description,
        maxMarks: this.quizz.maxMarks,
        numberofQuestions: this.quizz.numberofQuestions,
        active: this.quizz.active,
        category: this.quizz.category?.cid
      });
    });

    // 3. Load categories
    this._category.categories().subscribe(data => {
      this.categories = data;
    });
  }
  updateData() {
    let formValue = { ...this.quizzForm.value };
    formValue.category = { cid: formValue.category }; // if backend expects object
    formValue.qid = this.qId; // if backend needs qid for update
    this._quizz.updateQuizz(formValue).subscribe(
      data => {
        Swal.fire("Success", "Quizz updated successfully", "success");
      },
      error => {
        Swal.fire("Error", "Error in updating quizz", "error");
        console.log(error);
      }
    );
  }
}
