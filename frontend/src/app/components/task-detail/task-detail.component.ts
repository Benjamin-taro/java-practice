import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { UserService } from '../../services/user.service';
import { Task } from '../../models/task.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container">
      <div class="page-header">
        <a routerLink="/tasks" class="back-link">← 一覧に戻る</a>
        <h1>タスク詳細 / 編集</h1>
      </div>

      <div class="loading" *ngIf="loading">読み込み中...</div>

      <div class="error-box" *ngIf="error">
        <strong>⚠️ エラー</strong><br>{{ error }}
      </div>

      <form class="form-card" (ngSubmit)="update()" *ngIf="task && !loading">
        <div class="form-group">
          <label>タイトル <span class="required">*</span></label>
          <input [(ngModel)]="task.title" name="title" required class="input" />
        </div>
        <div class="form-group">
          <label>説明</label>
          <textarea [(ngModel)]="task.description" name="description" class="input" rows="3"></textarea>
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
        </div>
        <div class="meta" *ngIf="task.createdAt">
          作成日: {{ task.createdAt | date:'yyyy/MM/dd HH:mm' }}
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="submitting">
            {{ submitting ? '保存中...' : '更新する' }}
          </button>
          <button type="button" class="btn btn-danger" (click)="confirmDelete()">削除</button>
          <a routerLink="/tasks" class="btn btn-outline">キャンセル</a>
        </div>
      </form>

      <div class="delete-confirm" *ngIf="showDeleteConfirm">
        <p>このタスクを削除しますか？</p>
        <button (click)="delete()" class="btn btn-danger">削除する</button>
        <button (click)="showDeleteConfirm = false" class="btn btn-outline">キャンセル</button>
      </div>
    </div>
  `,
  styles: [`
    .container { max-width: 600px; margin: 2rem auto; padding: 0 1rem; }
    .page-header { margin-bottom: 1.5rem; }
    .back-link { color: #64748b; text-decoration: none; font-size: 0.9rem; }
    .back-link:hover { color: #1e293b; }
    h1 { margin: 0.5rem 0 0; color: #1e293b; }
    .loading { text-align: center; padding: 3rem; color: #64748b; }
    .error-box { background: #fef2f2; border: 1px solid #fca5a5; border-radius: 8px; padding: 1rem 1.5rem; margin-bottom: 1.5rem; color: #b91c1c; }
    .form-card { background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 2rem; }
    .form-group { margin-bottom: 1.2rem; }
    label { display: block; font-weight: 600; color: #374151; margin-bottom: 0.4rem; font-size: 0.9rem; }
    .required { color: #ef4444; }
    .input { width: 100%; padding: 0.6rem 0.9rem; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.95rem; box-sizing: border-box; }
    .input:focus { outline: none; border-color: #3b82f6; }
    textarea.input { resize: vertical; }
    .meta { font-size: 0.85rem; color: #94a3b8; margin-bottom: 1rem; }
    .form-actions { display: flex; gap: 1rem; margin-top: 2rem; flex-wrap: wrap; }
    .delete-confirm { background: #fef2f2; border: 1px solid #fca5a5; border-radius: 8px; padding: 1.5rem; margin-top: 1rem; }
    .delete-confirm p { margin: 0 0 1rem; color: #b91c1c; font-weight: 600; }
    .delete-confirm { display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; }
    .delete-confirm p { width: 100%; }
    .btn { padding: 0.6rem 1.5rem; border-radius: 6px; border: none; cursor: pointer; font-size: 0.95rem; text-decoration: none; display: inline-block; }
    .btn-primary { background: #3b82f6; color: white; }
    .btn-primary:hover:not(:disabled) { background: #2563eb; }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn-danger { background: #ef4444; color: white; }
    .btn-danger:hover { background: #dc2626; }
    .btn-outline { background: white; border: 1px solid #cbd5e1; color: #374151; }
    .btn-outline:hover { background: #f8fafc; }
  `]
})
export class TaskDetailComponent implements OnInit {
  task: Task | null = null;
  users: User[] = [];
  loading = true;
  error = '';
  submitting = false;
  showDeleteConfirm = false;

  constructor(private route: ActivatedRoute, private taskService: TaskService, private userService: UserService, private router: Router) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.taskService.getTask(id).subscribe({
      next: (t) => { this.task = t; this.loading = false; },
      error: (e) => { this.error = e.error?.message || e.message; this.loading = false; }
    });
    this.userService.getUsers().subscribe({ next: (u) => this.users = u, error: () => {} });
  }

  update() {
    if (!this.task?.id) return;
    this.submitting = true;
    this.taskService.updateTask(this.task.id, this.task).subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: (e) => { this.error = e.error?.message || e.message; this.submitting = false; }
    });
  }

  confirmDelete() { this.showDeleteConfirm = true; }

  delete() {
    if (!this.task?.id) return;
    this.taskService.deleteTask(this.task.id).subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: (e) => { this.error = e.error?.message || e.message; }
    });
  }
}
