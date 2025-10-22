import { HttpParams } from '@angular/common/http';
import { Component } from '@angular/core';
import { RouterModule, RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-start-screen',
  imports: [RouterModule, FormsModule],
  templateUrl: './start-screen.component.html',
  styleUrl: './start-screen.component.css',
})
export class StartScreenComponent {
  name: string = '';
  age: string = '';
  type: string = '';
  constructor(private router: Router) {}

  startQuiz() {
    this.router.navigate(['quiz'], {
      queryParams: { name: this.name, age: this.age, type: this.type },
    });
  }
}
