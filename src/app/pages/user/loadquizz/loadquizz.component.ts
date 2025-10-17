import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuizzService } from '../../../services/quizz.service';

@Component({
  selector: 'app-loadquizz',
  templateUrl: './loadquizz.component.html',
  styleUrls: ['./loadquizz.component.css']
})
export class LoadquizzComponent implements OnInit{
  cid:any;
  quizz:any;
  constructor(public route: ActivatedRoute,public quizzService:QuizzService) { }

  ngOnInit(): void {
    this.cid = this.route.snapshot.paramMap.get('cid');
    console.log(this.cid);
    this.quizzService.getQuizzesOfCategory(this.cid).subscribe(
      (data:any)=>{
        this.quizz = data;
        console.log(this.quizz);
      },
      (error)=>{
        console.log(error);
      }
    );
  }

}
