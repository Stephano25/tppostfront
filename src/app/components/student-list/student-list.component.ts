import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  filteredStudents: Student[] = [];
  selectedStatus: string = 'all';
  bugStatuses = ['all', 'new', 'open', 'closed'];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        this.students = data;
        this.filterStudents();
      },
      error: (err) => console.error('Erreur chargement étudiants', err)
    });
  }

  filterStudents(): void {
    if (this.selectedStatus === 'all') {
      this.filteredStudents = this.students;
    } else {
      this.filteredStudents = this.students.filter(
        s => s.bug === this.selectedStatus
      );
    }
  }

  onStatusChange(): void {
    if (this.selectedStatus === 'all') {
      this.loadStudents();
    } else {
      this.studentService.getStudentsByBugStatus(this.selectedStatus).subscribe({
        next: (data) => this.filteredStudents = data,
        error: (err) => console.error('Erreur filtrage', err)
      });
    }
  }

  getBugClass(bug: string): string {
    return `bug-${bug}`;
  }

  formatDate(date?: Date): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString('fr-FR');
  }
}