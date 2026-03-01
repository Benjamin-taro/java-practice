import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private api = '/api/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.api);
  }

  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.api, user);
  }

  getUserTasks(id: number): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.api}/${id}/tasks`);
  }
}
