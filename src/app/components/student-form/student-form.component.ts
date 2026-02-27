import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { Student, BugStatus } from '../../models/student.model';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent {
  @Output() studentAdded = new EventEmitter<void>();

  student: Partial<Student> = {
    first_name: '',
    last_name: '',
    gender: '',
    date_of_birth: undefined,
    email: '',
    country_of_birth: '',
    bug: 'new' as BugStatus
  };

  bugStatuses: BugStatus[] = ['new', 'open', 'closed'];
  genders = ['M', 'F'];

  constructor(private studentService: StudentService) {}

  onSubmit(): void {
    this.studentService.createStudent(this.student).subscribe({
      next: () => {
        alert('Étudiant ajouté avec succès !');
        this.resetForm();
        this.studentAdded.emit();
      },
      error: (err) => {
        console.error('Erreur création', err);
        alert('Erreur lors de l\'ajout');
      }
    });
  }

  resetForm(): void {
    this.student = {
      first_name: '',
      last_name: '',
      gender: '',
      date_of_birth: undefined,
      email: '',
      country_of_birth: '',
      bug: 'new'
    };
  }
}