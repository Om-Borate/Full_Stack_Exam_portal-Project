import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuizzService } from '../../../services/quizz.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-instructons',
  templateUrl: './instructons.component.html',
  styleUrl: './instructons.component.css'
})
export class InstructonsComponent implements OnInit {
  qid: any;
  quiz: any;
  constructor(private route: ActivatedRoute,private quizzService: QuizzService,private router: Router) { }

  ngOnInit(): void {
    this.qid = this.route.snapshot.paramMap.get('qid');
    console.log('Quiz ID from instructions:', this.qid);
    this.quizzService.getQuizz(this.qid).subscribe(
      (data: any) => {
        this.quiz = data;
        console.log('Quiz details:', this.quiz);
      },
      (error: any) => {
        console.error('Error loading quiz:', error);
      }
    );
  }
  startQuiz(){
    // this.router.navigate(['/start', this.qid]);
    Swal.fire({
      title: 'Quiz Started',
      icon:'info',
      showConfirmButton: true,
      confirmButtonText: 'Start Quiz',
      showCancelButton: true,
      cancelButtonText: 'Cancel'

    }).then((result) => {
      if (result.isConfirmed) {
        this.router.navigate(['/start', this.qid]);
      }
    });
  }
}
