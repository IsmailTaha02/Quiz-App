import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private general_url = 'https://opentdb.com/api.php?amount=10';
  private sport_url = 'https://opentdb.com/api.php?amount=10&category=21';
  private cs_url = 'https://opentdb.com/api.php?amount=10&category=18';
  private math_url = 'https://opentdb.com/api.php?amount=10&category=19';

  constructor(private http: HttpClient) {}

  getQuestions(quizType: string): Observable<any[]> {
    // ✅ Get the actual property value dynamically
    const url = (this as any)[`${quizType}_url`] || this.general_url;

    return this.http.get<any>(url).pipe(
      map((data) =>
        data.results.map((item: any) => ({
          ...item,
          question: this.decodeHTML(item.question),
          correct_answer: this.decodeHTML(item.correct_answer),
          incorrect_answers: item.incorrect_answers.map((ans: string) =>
            this.decodeHTML(ans),
          ),
        })),
      ),
    );
  }

  private decodeHTML(html: string): string {
    return html
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>');
  }
}
