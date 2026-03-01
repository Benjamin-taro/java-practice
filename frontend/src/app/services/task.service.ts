import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, TaskPage } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private api = '/api/tasks';

  constructor(private http: HttpClient) {}

  getTasks(page = 0, size = 10): Observable<TaskPage> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<TaskPage>(this.api, { params });
  }

  getTask(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.api}/${id}`);
  }

  createTask(task: Task): Observable<Task> {
    return this.http.post<Task>(this.api, task);
  }

  updateTask(id: number, task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.api}/${id}`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }

  searchTasks(q: string): Observable<Task[]> {
    const params = new HttpParams().set('q', q);
    return this.http.get<Task[]>(`${this.api}/search`, { params });
  }
}
