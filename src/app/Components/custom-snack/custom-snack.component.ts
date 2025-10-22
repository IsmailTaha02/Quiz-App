// custom-snackbar.component.ts
import { Component, Inject, Optional } from '@angular/core';
import {
  MAT_SNACK_BAR_DATA,
  MatSnackBarRef,
} from '@angular/material/snack-bar';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-custom-snackbar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <div class="snackbar-container">
      <div class="snackbar-wrapper">
        <div class="message">
          <p>Quiz Finished!</p>
          <p>Name: {{ data?.name }}</p>
          <p>Age: {{ data?.age }}</p>

          <p>Your Score: {{ data?.score }}/10</p>
        </div>
        <div class="actions">
          <button class="action-btn" (click)="startNewQuiz()">
            Start new quiz
          </button>
          <button class="action-btn" (click)="goToMenu()">
            Go back to menu
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .snackbar-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100vh;
      }
      .snackbar-wrapper {
        padding: 15px 20px;
        background-color: #323232;
        color: #fff;
        border-radius: 10px;
        min-width: 300px;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        font-family: Arial, sans-serif;
      }

      .message {
        font-size: 16px;
        font-weight: 500;
        margin-bottom: 10px;
        text-align: center;
      }

      .actions {
        display: flex;
        justify-content: space-between;
        gap: 30px;
      }

      .action-btn {
        padding: 6px 12px;
        background-color: #ff4081;
        border: none;
        border-radius: 6px;
        color: white;
        font-weight: bold;
        cursor: pointer;
        transition: background-color 0.2s;
      }

      .action-btn:hover {
        background-color: #f50057;
      }
    `,
  ],
})
export class CustomSnackbarComponent {
  message = 'Quiz Finished!';
  constructor(
    @Optional() private snackBarRef: MatSnackBarRef<CustomSnackbarComponent>,
    @Optional() @Inject(MAT_SNACK_BAR_DATA) public data: any,
    private router: Router,
  ) {
    if (!this.data) this.data = { score: 0 };
  }

  startNewQuiz() {
    this.snackBarRef?.dismiss();
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate(['quiz']);
    });
  }

  goToMenu() {
    console.log('Action 2 clicked');
    this.router.navigate(['start-screen']);
    this.snackBarRef?.dismiss();
  }
}
