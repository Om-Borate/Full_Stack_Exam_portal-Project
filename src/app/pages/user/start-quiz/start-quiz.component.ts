import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { QuizzService } from '../../../services/quizz.service';
import { QuestionsService } from '../../../services/questions.service';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Component({
  selector: 'app-start-quiz',
  templateUrl: './start-quiz.component.html',
  styleUrls: ['./start-quiz.component.css']
})
export class StartQuizComponent implements OnInit, OnDestroy {
  qid: any;
  quiz: any;
  marksgot = 0;
  totalMarks = 0;
  correctAnswers = 0;
  attempted = 0;
  timer: number = 0;
  totalTime: number = 0; // Store total time for progress calculation
  timerInterval: any;
  answers: { [key: number]: string } = {}; // Store answers for each question
  constructor(
    private route: ActivatedRoute,
    private quizzService: QuizzService,
    private questionService: QuestionsService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.qid = this.route.snapshot.paramMap.get('qid');
    console.log('Quiz ID:', this.qid);
    
    // Load quiz details
    this.questionService.getQuestionsOfQuizForTest(this.qid).subscribe(
      (data: any) => {
        this.quiz = data;
        // Set timer: questions * 2 minutes * 60 seconds
        this.totalTime = this.quiz.length * 2 * 60;
        this.timer = this.totalTime;
        this.quiz.forEach((q: any) => {
          q['givenAnswer'] = '';
        });
        this.startTimer();
        console.log('Quiz details:', this.quiz);
        console.log('Timer set to:', this.timer, 'seconds (', this.quiz.length, 'questions * 2 minutes)');
      },
      (error: any) => {
        console.error('Error loading quiz:', error);
      }
    );
  }

  // Method to handle option selection
  selectAnswer(questionIndex: number, selectedOption: string): void {
    this.answers[questionIndex] = selectedOption;
    console.log(`Question ${questionIndex + 1} answered:`, selectedOption);
    console.log('All answers:', this.answers);
  }

  submitQuiz(): void {
    const answeredQuestions = this.quiz.filter((q: any) => q.givenAnswer && q.givenAnswer.trim() !== '').length;
    const totalQuestions = this.quiz.length;
    
    Swal.fire({
      title: 'Submit Quiz?',
      text: `You have answered ${answeredQuestions} out of ${totalQuestions} questions. Are you sure you want to submit?`,
      icon: 'question',
      showConfirmButton: true,
      confirmButtonText: 'Yes, Submit!',
      showCancelButton: true,
      cancelButtonText: 'Continue Quiz'
    }).then((result) => {
      if (result.isConfirmed) {
        this.calculateResults();
      }
    });
  }

  calculateResults(): void {
    this.correctAnswers = 0;
    this.marksgot = 0;
    this.attempted = 0;

    // Get total marks from the quiz (assuming all questions have the same maxMarks or get it from quiz details)
    let totalMarks = 0;

    this.quiz.forEach((question: any, index: number) => {
      const userAnswer = question.givenAnswer;
      const correctAnswer = question.answer;
      
      // Calculate marks per question (assuming each question has equal weight)
      const singleMarks = question.maxMarks || 1; // Use question's maxMarks or default to 1
      totalMarks += singleMarks;
      
      if (userAnswer && userAnswer.trim() !== '') {
        this.attempted++;
        
        if (userAnswer === correctAnswer) {
          this.correctAnswers++;
          this.marksgot += singleMarks;
        }
      }
    });

    // Store total marks for display
    this.totalMarks = totalMarks;

    console.log('Quiz Results:');
    console.log('Correct Answers:', this.correctAnswers);
    console.log('Marks Obtained:', this.marksgot);
    console.log('Total Marks:', this.totalMarks);
    console.log('Attempted Questions:', this.attempted);
    console.log('Total Questions:', this.quiz.length);
    console.log('All Questions with answers:', this.quiz);

    // Show results
    this.showResults();
  }

  showResults(): void {
    Swal.fire({
      title: 'Quiz Completed!',
      html: `
        <div style="text-align: left; margin: 20px 0;">
          <p><strong>Total Questions:</strong> ${this.quiz.length}</p>
          <p><strong>Attempted:</strong> ${this.attempted}</p>
          <p><strong>Correct Answers:</strong> ${this.correctAnswers}</p>
          <p><strong>Marks Obtained:</strong> ${this.marksgot.toFixed(2)} out of ${this.totalMarks}</p>
          <p><strong>Percentage:</strong> ${((this.marksgot / this.totalMarks) * 100).toFixed(1)}%</p>
        </div>
      `,
      icon: 'success',
      confirmButtonText: 'OK'
    }).then(() => {
      // Navigate back to user dashboard or quiz list
      this.router.navigate(['/user']);
    });
  }
  startTimer(): void {
    this.timerInterval = setInterval(() => {
      if (this.timer <= 0) {
        this.submitQuiz();
        clearInterval(this.timerInterval);
      } else {
        this.timer--;
      }
    }, 1000); // 1000ms = 1 second
  }

  // Method to format timer display (MM:SS)
  getFormattedTime(): string {
    const minutes = Math.floor(this.timer / 60);
    const seconds = this.timer % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  // Method to get progress percentage for spinner
  getTimerProgress(): number {
    if (this.totalTime === 0) return 0;
    const elapsed = this.totalTime - this.timer;
    return (elapsed / this.totalTime) * 100;
  }

  ngOnDestroy(): void {
    // Clean up timer when component is destroyed
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }
}

