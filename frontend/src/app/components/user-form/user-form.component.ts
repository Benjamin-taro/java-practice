import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container">
      <div class="page-header">
        <a routerLink="/users" class="back-link">← ユーザー一覧に戻る</a>
        <h1>ユーザー追加</h1>
      </div>

      <div class="error-box" *ngIf="error">
        <strong>⚠️ エラー</strong><br>{{ error }}
      </div>

      <form class="form-card" (ngSubmit)="submit()">
        <div class="form-group">
          <label>名前 <span class="required">*</span></label>
          <input [(ngModel)]="user.name" name="name" required class="input" placeholder="例: 田中 太郎" />
        </div>
        <div class="form-group">
          <label>メールアドレス</label>
          <input [(ngModel)]="user.email" name="email" type="email" class="input" placeholder="例: taro@example.com" />
        </div>

        <div class="form-actions">
          <button type="submit" class="btn btn-primary" [disabled]="submitting || !user.name">
            {{ submitting ? '保存中...' : '追加する' }}
          </button>
          <a routerLink="/users" class="btn btn-outline">キャンセル</a>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .container { max-width: 500px; margin: 2rem auto; padding: 0 1rem; }
    .page-header { margin-bottom: 1.5rem; }
    .back-link { color: #64748b; text-decoration: none; font-size: 0.9rem; }
    h1 { margin: 0.5rem 0 0; color: #1e293b; }
    .error-box { background: #fef2f2; border: 1px solid #fca5a5; border-radius: 8px; padding: 1rem 1.5rem; margin-bottom: 1.5rem; color: #b91c1c; }
    .form-card { background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 2rem; }
    .form-group { margin-bottom: 1.2rem; }
    label { display: block; font-weight: 600; color: #374151; margin-bottom: 0.4rem; font-size: 0.9rem; }
    .required { color: #ef4444; }
    .input { width: 100%; padding: 0.6rem 0.9rem; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.95rem; box-sizing: border-box; }
    .form-actions { display: flex; gap: 1rem; margin-top: 2rem; }
    .btn { padding: 0.6rem 1.5rem; border-radius: 6px; border: none; cursor: pointer; font-size: 0.95rem; text-decoration: none; display: inline-block; }
    .btn-primary { background: #3b82f6; color: white; }
    .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
    .btn-outline { background: white; border: 1px solid #cbd5e1; color: #374151; }
  `]
})
export class UserFormComponent {
  user: User = { name: '' };
  error = '';
  submitting = false;

  constructor(private userService: UserService, private router: Router) {}

  submit() {
    this.submitting = true;
    this.userService.createUser(this.user).subscribe({
      next: () => this.router.navigate(['/users']),
      error: (e) => { this.error = e.error?.message || e.message; this.submitting = false; }
    });
  }
}
