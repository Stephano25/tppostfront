import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats.component.html',
  styleUrls: ['./stats.component.css']
})
export class StatsComponent implements OnInit {
  totalStudents: number = 0;
  statsByBug: any[] = [];
  statsByCountry: any[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    console.log('Chargement des statistiques...'); // Pour déboguer
    
    // Total des étudiants
    this.studentService.getAllStudents().subscribe({
      next: (data) => {
        console.log('Étudiants reçus:', data.length);
        this.totalStudents = data.length;
      },
      error: (err) => console.error('Erreur total', err)
    });

    // Statistiques par bug
    this.studentService.getStatsByBug().subscribe({
      next: (data) => {
        console.log('Stats par bug:', data);
        this.statsByBug = data;
      },
      error: (err) => console.error('Erreur stats bug', err)
    });

    // Statistiques par pays
    this.studentService.getStatsByCountry().subscribe({
      next: (data) => {
        console.log('Stats par pays:', data);
        this.statsByCountry = data;
      },
      error: (err) => console.error('Erreur stats pays', err)
    });
  }
}