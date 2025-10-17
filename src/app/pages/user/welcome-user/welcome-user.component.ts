import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-welcome-user',
  templateUrl: './welcome-user.component.html',
  styleUrl: './welcome-user.component.css'
})
export class WelcomeUserComponent implements OnInit {
  
  // Sample data for statistics - you can replace these with actual API calls
  availableQuizzes = 25;
  availableCategories = 8;
  totalQuestions = 150;
  activeUsers = 1200;

  constructor() { }

  ngOnInit(): void {
    // You can add API calls here to fetch real statistics
    // this.loadStatistics();
  }

  // Example method to load real statistics from API
  // loadStatistics(): void {
  //   this.quizService.getStatistics().subscribe(
  //     (data: any) => {
  //       this.availableQuizzes = data.totalQuizzes;
  //       this.availableCategories = data.totalCategories;
  //       this.totalQuestions = data.totalQuestions;
  //       this.activeUsers = data.activeUsers;
  //     }
  //   );
  // }
}
