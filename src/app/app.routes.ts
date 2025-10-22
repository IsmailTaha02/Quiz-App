import { Routes } from '@angular/router';
import { StartScreenComponent } from './Components/start-screen/start-screen.component';
import { QuizComponent } from './Components/quiz/quiz.component';
import { CustomSnackbarComponent } from './Components/custom-snack/custom-snack.component';

export const routes: Routes = [
  { path: '', redirectTo: 'start-screen', pathMatch: 'full' },
  { path: 'start-screen', component: StartScreenComponent },
  { path: 'quiz', component: QuizComponent },
  { path: 'custom-snack', component: CustomSnackbarComponent },
];
