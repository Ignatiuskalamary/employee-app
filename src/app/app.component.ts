import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
//import { GeminiService } from './services/gemini.service';
import { EmployeeFormComponent } from './employee-form/employee-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, EmployeeFormComponent],
  template: `
    <div class="main-content">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [
    `
      .main-content {
        padding: 20px;
        background-color: #f7f7f7;
        min-height: 100vh;
      }
    `,
  ],
})
export class AppComponent {}
