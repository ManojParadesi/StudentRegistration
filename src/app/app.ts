import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 

interface Student {
  studentName: string;
  usn: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',  // <--- Pointing to YOUR specific file name
  styleUrls: ['./app.css']    // <--- Pointing to YOUR specific file name
})
export class AppComponent {
  studentModel: Student = {
    studentName: '',
    usn: ''
  };

  onSubmit(): void {
    if (this.studentModel.studentName && this.studentModel.usn) {
      console.log('Form Submitted Data:', this.studentModel);
      alert(`Registration successful for: ${this.studentModel.studentName}`);
      this.studentModel = { studentName: '', usn: '' };
    }
  }
}