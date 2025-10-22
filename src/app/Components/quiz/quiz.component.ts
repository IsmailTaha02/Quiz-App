import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CustomSnackbarComponent } from '../custom-snack/custom-snack.component';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../Services/api.service';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css'],
  standalone: true,
  imports: [CommonModule],
})
export class QuizComponent implements OnInit {
  quizData: any[] = [];
  questions: string[] = [];
  pickedQuestion = '';
  questionNumber = 0;
  correctAnswer = '';
  answers: string[] = [];
  randoms: number[] = [];
  selectedAnswer: number | null = null;
  activeClass: string = '';
  isAnswered: boolean = false;
  userScore = 0;
  quizType = 'General';
  name = 'noname';
  age = '-';
  imgUrl = 'general.jpg';

  constructor(
    private http: HttpClient,
    private snackBar: MatSnackBar,
    private route: ActivatedRoute,
    private apiService: ApiService,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (params['type']) this.quizType = params['type'];
      if (params['name']) this.name = params['name'];
      if (params['age']) this.age = params['age'];
    });

    this.apiService.getQuestions(this.quizType).subscribe({
      next: (questions) => {
        this.quizData = questions;
        this.pickQuestion();
        console.log(this.quizData);
      },
    });

    if (this.quizType === 'sport') {
      this.quizType = 'Sport';
      this.imgUrl = '/sport.jpeg';
    }
    if (this.quizType === 'cs') {
      this.quizType = 'Computer Science';
      this.imgUrl = '/cs.jpg';
    }
    if (this.quizType === 'math') {
      this.quizType = 'Math';
      this.imgUrl = '/math.jpeg';
    }

    // this.http.get<any>(api_url).subscribe({
    //   next: (data) => {
    //     this.quizData = data.results.map((item: any) => ({
    //       ...item,
    //       question: this.decodeHTML(item.question),
    //       correct_answer: this.decodeHTML(item.correct_answer),
    //       incorrect_answers: item.incorrect_answers.map((ans: string) =>
    //         this.decodeHTML(ans),
    //       ),
    //     }));

    //     this.pickQuestion();
    //     console.log('Decoded Quiz Data:', this.quizData);
    //   },
    //   error: (err) => console.error('Error:', err),
    // });
  }

  private pickQuestion() {
    // const randomNumber = Math.floor(Math.random() * 10);
    this.pickedQuestion = this.quizData[this.questionNumber].question;
    this.correctAnswer = this.quizData[this.questionNumber].correct_answer;
    this.answers = [
      this.correctAnswer,
      ...this.quizData[this.questionNumber].incorrect_answers,
    ];

    // Shuffle answers
    this.randoms = [];

    if (this.answers.length === 2) {
      //True False question

      // True/False
      // this.randoms = [0, 1].sort(() => Math.random() - 0.5);

      const r = Math.floor(Math.random() * 2);
      this.randoms.push(r);
      this.randoms.includes(0) ? this.randoms.push(1) : this.randoms.push(0);
    } else {
      while (this.randoms.length < 4) {
        const r = Math.floor(Math.random() * 4);
        if (!this.randoms.includes(r)) this.randoms.push(r);
      }
    }

    this.questionNumber++;
  }

  private decodeHTML(html: string): string {
    return html
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
  }

  async checkAnswer(clickedAnswer: string, answerNumber: number) {
    this.isAnswered = true;
    this.selectedAnswer = answerNumber;

    if (clickedAnswer == this.correctAnswer) this.userScore++;

    await this.delay(1500);
    this.isAnswered = false;
    this.selectedAnswer = null;

    await this.delay(100);
    if (this.questionNumber == 10) this.endQuiz();
    else this.pickQuestion();
  }

  async delay(ms: number) {
    await this.sleep(ms);
  }

  sleep(ms: any) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  endQuiz() {
    console.log('Quiz Ended');
    console.log('User Score', this.userScore);
    this.snackBar.openFromComponent(CustomSnackbarComponent, {
      data: { score: this.userScore, name: this.name, age: this.age },
    });
  }
}
