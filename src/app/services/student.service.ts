import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiUrl = 'http://localhost:3000/api/students';

  constructor(private http: HttpClient) {}

  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }

  getStudentsByBugStatus(status: string): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.apiUrl}/bug/${status}`);
  }

  createStudent(student: Partial<Student>): Observable<Student> {
    return this.http.post<Student>(this.apiUrl, student);
  }

  getStatsByBug(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/stats/by-bug`);
  }

  getStatsByCountry(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/stats/by-country`);
  }
}