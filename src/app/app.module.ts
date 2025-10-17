import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { HttpClient, provideHttpClient, withFetch, withInterceptorsFromDi } from '@angular/common/http';


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { SignupComponent } from './pages/signup/signup.component';
import { LoginComponent } from './pages/login/login.component';
import {MatDialogModule} from '@angular/material/dialog';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatToolbarModule} from '@angular/material/toolbar';
import { NgxUiLoaderModule, NgxUiLoaderHttpModule } from 'ngx-ui-loader';
 import { authInterceptorProviders } from './services/auth.intersepter';
import { DashboardComponent } from './pages/admin/dashboard/dashboard.component';
import { UserDashboardComponent} from './pages/user/user-dashboard/user-dashboard.component';
import {MatListModule} from '@angular/material/list';
import { SidebarComponent } from './pages/admin/sidebar/sidebar.component';
import { WelcomeComponent } from './pages/admin/welcome/welcome.component';
import { ViewCategoriesComponent } from './pages/admin/view-categories/view-categories.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { AddCategoryComponent } from './pages/admin/add-category/add-category.component';
import { AddQuizzComponent } from './pages/admin/add-quizz/add-quizz.component';
import { ViewQuizzComponent } from './pages/admin/view-quizz/view-quizz.component';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { UpdateQuizzComponent } from './pages/admin/update-quizz/update-quizz.component';
import { NgModel, FormsModule} from '@angular/forms';
import { ViewQuestionsComponent } from './pages/admin/view-questions/view-questions.component';
import { AddQuestionsComponent } from './pages/admin/add-questions/add-questions.component';
import { UpdateQuestionComponent } from './pages/admin/update-question/update-question.component';
import { UserSidebarComponent } from './pages/user/user-sidebar/user-sidebar.component';
import { LoadquizzComponent } from './pages/user/loadquizz/loadquizz.component';
import { InstructonsComponent } from './pages/user/instructons/instructons.component';
import { StartQuizComponent } from './pages/user/start-quiz/start-quiz.component';
import { WelcomeUserComponent } from './pages/user/welcome-user/welcome-user.component';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    SignupComponent,
    LoginComponent,
    DashboardComponent,
    UserDashboardComponent,
    SidebarComponent,
    WelcomeComponent,
    ViewCategoriesComponent,
    ProfileComponent,
    AddCategoryComponent,
    AddQuizzComponent,
    ViewQuizzComponent,
    UpdateQuizzComponent,
    ViewQuestionsComponent,
    AddQuestionsComponent,
    UpdateQuestionComponent,
    UserSidebarComponent,
    LoadquizzComponent,
    InstructonsComponent,
    StartQuizComponent,
    WelcomeUserComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    ReactiveFormsModule,
  MatIconModule,
  MatSelectModule,
    MatDialogModule,
    MatSnackBarModule,
    MatToolbarModule,
    MatListModule,
    NgxUiLoaderModule,
    NgxUiLoaderHttpModule.forRoot({ showForeground: true }),
    MatSlideToggleModule,
    FormsModule,
    MatProgressSpinnerModule
],
  providers: [
    authInterceptorProviders,
    provideClientHydration(),
    provideAnimationsAsync(),
    provideHttpClient(
      withFetch(),
      withInterceptorsFromDi()
    )
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
