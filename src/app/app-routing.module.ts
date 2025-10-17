import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SignupComponent } from './pages/signup/signup.component';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { DashboardComponent } from './pages/admin/dashboard/dashboard.component';
import { UserDashboardComponent } from './pages/user/user-dashboard/user-dashboard.component';
import { WelcomeComponent } from './pages/admin/welcome/welcome.component';
import { ViewCategoriesComponent } from './pages/admin/view-categories/view-categories.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { AdminGuard } from './services/admin.guard';
import { NormalGuard } from './services/normal.guard';
import { AddCategoryComponent } from './pages/admin/add-category/add-category.component';
import { AddQuizzComponent } from './pages/admin/add-quizz/add-quizz.component';
import { ViewQuizzComponent } from './pages/admin/view-quizz/view-quizz.component';
import { UpdateQuizzComponent } from './pages/admin/update-quizz/update-quizz.component';
import { ViewQuestionsComponent } from './pages/admin/view-questions/view-questions.component';
import { AddQuestionsComponent } from './pages/admin/add-questions/add-questions.component';
import { UpdateQuestionComponent } from './pages/admin/update-question/update-question.component';
import { LoadquizzComponent } from './pages/user/loadquizz/loadquizz.component';
import { InstructonsComponent } from './pages/user/instructons/instructons.component';
import { StartQuizComponent } from './pages/user/start-quiz/start-quiz.component';
import { WelcomeUserComponent } from './pages/user/welcome-user/welcome-user.component';

const routes: Routes = [{
  path: 'signup',
  component: SignupComponent,
  pathMatch: 'full'
},
{
  path: 'login',
  component: LoginComponent,
  pathMatch: 'full'
},
{
  path: '',
  component:HomeComponent,
  pathMatch: 'full'
},
{
  path: 'admin',
  component: DashboardComponent,
  canActivate: [AdminGuard],
  children:[
    {
      path: '',
      redirectTo: 'welcome',
      pathMatch: 'full'
    },
    {
      path:'welcome',
      component:WelcomeComponent
    },
    {
      path:'view-categories',
      component:ViewCategoriesComponent
    },
    {
      path:'add-category',
      component:AddCategoryComponent
    },
    {
      path:'profile',
      component:ProfileComponent
    },
    {
      path:'add-quizz',
      component:AddQuizzComponent
    },
    {
      path:'view-quizz',
      component:ViewQuizzComponent
    },
    {
      path:'update-quizz/:qid',
      component:UpdateQuizzComponent
    },
    {
      path:'view-questions/:qid/:title',
      component:ViewQuestionsComponent
    },
    {
      path:'add-question/:qid',
      component:AddQuestionsComponent
    },
    {
      path:'update-question/:quesId',
      component:UpdateQuestionComponent
    }
  ]
},
{
  path:'user',
  component:UserDashboardComponent,
  canActivate: [NormalGuard],
  children:[
    {
      path:'',
      component:WelcomeUserComponent,
      pathMatch:'full'
    },
    {
      path:'instructions/:qid',
      component:InstructonsComponent
    },
    {
      path:'load-quiz/:cid',
      component:LoadquizzComponent
    },
  ]
},
{
  path:'start/:qid',
  component:StartQuizComponent
},
// {
//   path:'load-quiz/:cid',
//   component:LoadquizzComponent,
//   canActivate: [NormalGuard],
// },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
