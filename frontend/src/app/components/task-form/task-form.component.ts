import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { UserService } from '../../services/user.service';
import { Task } from '../../models/task.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container">
      <div class="page-header">
        <a routerLink="/tasks" class="back-link">← 一覧に戻る</a>
        <h1>タスク作成</h1>
      </div>

      <div class="error-box" *ngIf="error">
        <strong>⚠️ エラー</strong><br>{{ error }}
      </div>

      <form class="form-card" (ngSubmit)="submit()">
        <div class="form-group">
          <label>タイトル <span class="required">*</span></label>
          <input [(ngModel)]="task.title" name="title" required class="input" placeholder="タスクのタイトル" />
        </div>
        <div class="form-group">
          <label>説明</label>
          <textarea [(ngModel)]="task.description" name="description" class="input" rows="3" placeholder="詳細説明（任意）"></textarea>
        </div>
        <div class="form-group">
          <label>ステータス</label>
          <select [(ngModel)]="task.status" name="status" class="input">
            <option value="TODO">未着手</option>
            <option value="IN_PROGRESS">進行中</option>
            <option value="DONE">完了</option>
          </select>
        </div>
        <div class="form-group">
          <label>担当ユーザー</label>
          <select [(ngModel)]="task.userId" name="userId" class="input">
            <option [value]="undefined">-- 未割り当て --</option>
            <option *ngFor="let u of users" [value]="u.id">{{ u.name }}</option>
          </select>
          <div class="hint" *ngIf="usersError">ユーザー取得失敗（/api/users が未実装）</div>
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="submitting || !task.title">
            {{ submitting ? '保存中...' : '作成する' }}
          </button>
          <a routerLink="/tasks" class="btn btn-outline">キャンセル</a>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .container { max-width: 600px; margin: 2rem auto; padding: 0 1rem; }
    .page-header { margin-bottom: 1.5rem; }
    .back-link { color: #64748b; text-decoration: none; font-size: 0.9rem; }
    .back-link:hover { color: #1e293b; }
    h1 { margin: 0.5rem 0 0; color: #1e293b; }
    .error-box { background: #fef2f2; border: 1px solid #fca5a5; border-radius: 8px; padding: 1rem 1.5rem; margin-bottom: 1.5rem; color: #b91c1c; }
    .form-card { background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 2rem; }
    .form-group { margin-bottom: 1.2rem; }
    label { display: block; font-weight: 600; color: #374151; margin-bottom: 0.4rem; font-size: 0.9rem; }
    .required { color: #ef4444; }
    .input { width: 100%; padding: 0.6rem 0.9rem; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.95rem; box-sizing: border-box; }
    .input:focus { outline: none; border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.1); }
    textarea.input { resize: vertical; }
    .hint { font-size: 0.8rem; color: #f59e0b; margin-top: 0.3rem; }
    .form-actions { display: flex; gap: 1rem; margin-top: 2rem; }
    .btn { padding: 0.6rem 1.5rem; border-radius: 6px; border: none; cursor: pointer; font-size: 0.95rem; text-decoration: none; display: inline-block; }
    .btn-primary { background: #3b82f6; color: white; }
    .btn-primary:hover:not(:disabled) { background: #2563eb; }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn-outline { background: white; border: 1px solid #cbd5e1; color: #374151; }
    .btn-outline:hover { background: #f8fafc; }
  `]
})
export class TaskFormComponent implements OnInit {
  task: Task = { title: '', status: 'TODO' };
  users: User[] = [];
  error = '';
  usersError = false;
  submitting = false;

  constructor(private taskService: TaskService, private userService: UserService, private router: Router) {}

  ngOnInit() {
    this.userService.getUsers().subscribe({
      next: (users) => this.users = users,
      error: () => this.usersError = true
    });
  }

  submit() {
    this.submitting = true;
    this.error = '';
    this.taskService.createTask(this.task).subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: (e) => { this.error = e.error?.message || e.message; this.submitting = false; }
    });
  }
}
