import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { TaskService } from '../../services/task.service';
import { User } from '../../models/user.model';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <div class="page-header">
        <h1>ユーザー一覧</h1>
        <a routerLink="/users/new" class="btn btn-primary">+ ユーザー追加</a>
      </div>

      <div class="error-box" *ngIf="error">
        <strong>⚠️ APIに接続できません</strong><br>{{ error }}
      </div>

      <div class="loading" *ngIf="loading">読み込み中...</div>

      <div class="user-list" *ngIf="!loading && !error">
        <div *ngIf="users.length === 0" class="empty-state">
          ユーザーがいません。「ユーザー追加」から作成してください。
        </div>

        <div class="user-card" *ngFor="let user of users">
          <div class="user-info">
            <div class="avatar">{{ user.name[0] }}</div>
            <div>
              <div class="user-name">{{ user.name }}</div>
              <div class="user-email">{{ user.email || 'メール未設定' }}</div>
            </div>
          </div>
          <button class="btn btn-sm" (click)="loadUserTasks(user)">タスクを見る</button>
        </div>
      </div>

      <div class="user-tasks" *ngIf="selectedUser">
        <h2>{{ selectedUser.name }} のタスク</h2>
        <div class="loading" *ngIf="tasksLoading">読み込み中...</div>
        <div class="task-item" *ngFor="let task of userTasks">
          <span class="badge" [class]="'badge-' + task.status.toLowerCase()">{{ statusLabel(task.status) }}</span>
          <span class="task-title">{{ task.title }}</span>
          <a [routerLink]="['/tasks', task.id]" class="btn btn-sm">編集</a>
        </div>
        <div *ngIf="userTasks.length === 0 && !tasksLoading" class="empty-state">タスクがありません</div>
      </div>
    </div>
  `,
  styles: [`
    .container { max-width: 700px; margin: 2rem auto; padding: 0 1rem; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    h1 { margin: 0; color: #1e293b; }
    .error-box { background: #fef2f2; border: 1px solid #fca5a5; border-radius: 8px; padding: 1rem 1.5rem; margin-bottom: 1.5rem; color: #b91c1c; }
    .loading { text-align: center; padding: 3rem; color: #64748b; }
    .empty-state { text-align: center; padding: 2rem; color: #94a3b8; }
    .user-card { display: flex; justify-content: space-between; align-items: center; background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 1rem 1.5rem; margin-bottom: 0.8rem; }
    .user-info { display: flex; align-items: center; gap: 1rem; }
    .avatar { width: 42px; height: 42px; background: #3b82f6; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 1.1rem; }
    .user-name { font-weight: 600; color: #1e293b; }
    .user-email { font-size: 0.85rem; color: #64748b; margin-top: 0.2rem; }
    .user-tasks { background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 1.5rem; margin-top: 2rem; }
    h2 { margin: 0 0 1rem; color: #1e293b; }
    .task-item { display: flex; align-items: center; gap: 1rem; padding: 0.7rem 0; border-bottom: 1px solid #f1f5f9; }
    .task-item:last-child { border-bottom: none; }
    .task-title { flex: 1; }
    .badge { font-size: 0.75rem; padding: 0.2rem 0.6rem; border-radius: 999px; font-weight: 600; }
    .badge-todo { background: #f1f5f9; color: #64748b; }
    .badge-in_progress { background: #fef3c7; color: #b45309; }
    .badge-done { background: #dcfce7; color: #166534; }
    .btn { padding: 0.5rem 1.2rem; border-radius: 6px; border: none; cursor: pointer; font-size: 0.9rem; text-decoration: none; display: inline-block; background: #3b82f6; color: white; }
    .btn:hover { background: #2563eb; }
    .btn-primary { background: #3b82f6; color: white; }
    .btn-sm { padding: 0.3rem 0.8rem; font-size: 0.8rem; }
  `]
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  loading = false;
  error = '';
  selectedUser: User | null = null;
  userTasks: Task[] = [];
  tasksLoading = false;

  constructor(private userService: UserService, private taskService: TaskService) {}

  ngOnInit() {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (u) => { this.users = u; this.loading = false; },
      error: (e) => { this.error = e.message; this.loading = false; }
    });
  }

  loadUserTasks(user: User) {
    this.selectedUser = user;
    this.tasksLoading = true;
    this.userTasks = [];
    this.userService.getUserTasks(user.id!).subscribe({
      next: (t) => { this.userTasks = t; this.tasksLoading = false; },
      error: () => { this.tasksLoading = false; }
    });
  }

  statusLabel(status: string): string {
    return { TODO: '未着手', IN_PROGRESS: '進行中', DONE: '完了' }[status] || status;
  }
}
