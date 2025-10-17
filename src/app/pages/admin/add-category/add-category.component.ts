import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../../../services/category.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { error } from 'console';


@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.css'
})
export class AddCategoryComponent implements OnInit {
  public categoryForm!:FormGroup;
constructor(private _category:CategoryService,private fb:FormBuilder){}

ngOnInit(): void {

    this.categoryForm = this.fb.group({
      title: ['',Validators.required],
      description: ['',Validators.required]
    });
}
onSubmit()
{
  if(this.categoryForm.valid){
    this._category.addCategory(this.categoryForm.value).subscribe(
      (data:any)=>{
        Swal.fire("Category Added Successfully","Category added successfully","success");
      },
  (error)=>{
    Swal.fire("Error","Something went wrong","error");
    console.log(error)
  }
);}
}
}
