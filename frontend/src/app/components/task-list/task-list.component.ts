import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task, TaskPage } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="container">
      <div class="page-header">
        <h1>タスク一覧</h1>
        <a routerLink="/tasks/new" class="btn btn-primary">+ 新規作成</a>
      </div>

      <div class="search-bar">
        <input [(ngModel)]="searchQuery" placeholder="キーワード検索..." (keyup.enter)="search()" class="input" />
        <button (click)="search()" class="btn">検索</button>
        <button (click)="clearSearch()" class="btn btn-outline" *ngIf="isSearching">クリア</button>
      </div>

      <div class="error-box" *ngIf="error">
        <strong>⚠️ APIに接続できません</strong><br>
        <span>Spring Boot を起動してください（localhost:8080）</span>
        <p class="error-detail">{{ error }}</p>
      </div>

      <div class="loading" *ngIf="loading">読み込み中...</div>

      <div class="task-grid" *ngIf="!loading && !error">
        <div *ngIf="tasks.length === 0" class="empty-state">
          タスクがありません。「新規作成」から追加してください。
        </div>
        <div class="task-card" *ngFor="let task of tasks" [class]="'status-' + task.status.toLowerCase()">
          <div class="task-header">
            <span class="badge" [class]="'badge-' + task.status.toLowerCase()">{{ statusLabel(task.status) }}</span>
            <span class="task-user" *ngIf="task.userName">👤 {{ task.userName }}</span>
          </div>
          <h3 class="task-title">{{ task.title }}</h3>
          <p class="task-desc">{{ task.description }}</p>
          <div class="task-footer">
            <span class="task-date" *ngIf="task.createdAt">{{ task.createdAt | date:'yyyy/MM/dd' }}</span>
            <a [routerLink]="['/tasks', task.id]" class="btn btn-sm">詳細 →</a>
          </div>
        </div>
      </div>

      <div class="pagination" *ngIf="!isSearching && totalPages > 1">
        <button (click)="changePage(currentPage - 1)" [disabled]="currentPage === 0" class="btn btn-outline">前へ</button>
        <span>{{ currentPage + 1 }} / {{ totalPages }}</span>
        <button (click)="changePage(currentPage + 1)" [disabled]="currentPage === totalPages - 1" class="btn btn-outline">次へ</button>
      </div>
    </div>
  `,
  styles: [`
    .container { max-width: 900px; margin: 2rem auto; padding: 0 1rem; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    h1 { margin: 0; color: #1e293b; }
    .search-bar { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; }
    .input { flex: 1; padding: 0.6rem 1rem; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.95rem; }
    .error-box { background: #fef2f2; border: 1px solid #fca5a5; border-radius: 8px; padding: 1rem 1.5rem; margin-bottom: 1.5rem; color: #b91c1c; }
    .error-detail { font-size: 0.8rem; margin: 0.5rem 0 0; opacity: 0.7; }
    .loading { text-align: center; padding: 3rem; color: #64748b; }
    .task-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1rem; }
    .empty-state { grid-column: 1/-1; text-align: center; padding: 3rem; color: #94a3b8; }
    .task-card { background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 1.2rem; border-left: 4px solid #cbd5e1; }
    .task-card.status-todo { border-left-color: #94a3b8; }
    .task-card.status-in_progress { border-left-color: #f59e0b; }
    .task-card.status-done { border-left-color: #22c55e; }
    .task-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.8rem; }
    .badge { font-size: 0.75rem; padding: 0.2rem 0.6rem; border-radius: 999px; font-weight: 600; }
    .badge-todo { background: #f1f5f9; color: #64748b; }
    .badge-in_progress { background: #fef3c7; color: #b45309; }
    .badge-done { background: #dcfce7; color: #166534; }
    .task-user { font-size: 0.8rem; color: #64748b; }
    .task-title { margin: 0 0 0.5rem; color: #1e293b; font-size: 1rem; }
    .task-desc { margin: 0 0 1rem; color: #64748b; font-size: 0.85rem; min-height: 2rem; }
    .task-footer { display: flex; justify-content: space-between; align-items: center; }
    .task-date { font-size: 0.8rem; color: #94a3b8; }
    .pagination { display: flex; justify-content: center; align-items: center; gap: 1rem; margin-top: 2rem; }
    .btn { padding: 0.5rem 1.2rem; border-radius: 6px; border: none; cursor: pointer; font-size: 0.9rem; text-decoration: none; display: inline-block; background: #3b82f6; color: white; }
    .btn:hover { background: #2563eb; }
    .btn-primary { background: #3b82f6; color: white; }
    .btn-outline { background: white; border: 1px solid #cbd5e1; color: #374151; }
    .btn-outline:hover { background: #f8fafc; }
    .btn-sm { padding: 0.3rem 0.8rem; font-size: 0.8rem; }
    .btn:disabled { opacity: 0.4; cursor: not-allowed; }
  `]
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  loading = false;
  error = '';
  searchQuery = '';
  isSearching = false;
  currentPage = 0;
  totalPages = 0;

  constructor(private taskService: TaskService) {}

  ngOnInit() { this.loadTasks(); }

  loadTasks() {
    this.loading = true;
    this.error = '';
    this.taskService.getTasks(this.currentPage).subscribe({
      next: (res: any) => {
        // ページネーション形式 or 配列形式どちらにも対応
        if (Array.isArray(res)) {
          this.tasks = res;
          this.totalPages = 1;
        } else {
          this.tasks = res.content;
          this.totalPages = res.totalPages;
        }
        this.loading = false;
      },
      error: (e) => { this.error = e.message; this.loading = false; }
    });
  }

  search() {
    if (!this.searchQuery.trim()) return;
    this.loading = true;
    this.error = '';
    this.isSearching = true;
    this.taskService.searchTasks(this.searchQuery).subscribe({
      next: (tasks) => { this.tasks = tasks; this.loading = false; },
      error: (e) => { this.error = e.message; this.loading = false; }
    });
  }

  clearSearch() {
    this.searchQuery = '';
    this.isSearching = false;
    this.loadTasks();
  }

  changePage(page: number) {
    this.currentPage = page;
    this.loadTasks();
  }

  statusLabel(status: string): string {
    return { TODO: '未着手', IN_PROGRESS: '進行中', DONE: '完了' }[status] || status;
  }
}
