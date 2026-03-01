import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-brand">🗂️ TaskApp</div>
      <ul class="nav-links">
        <li><a routerLink="/tasks" routerLinkActive="active">タスク一覧</a></li>
        <li><a routerLink="/tasks/new" routerLinkActive="active">タスク作成</a></li>
        <li><a routerLink="/users" routerLinkActive="active">ユーザー</a></li>
      </ul>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex;
      align-items: center;
      gap: 2rem;
      padding: 1rem 2rem;
      background: #1e293b;
      color: white;
    }
    .nav-brand { font-size: 1.2rem; font-weight: 700; }
    .nav-links { display: flex; gap: 1.5rem; list-style: none; margin: 0; padding: 0; }
    .nav-links a { color: #94a3b8; text-decoration: none; padding: 0.3rem 0.6rem; border-radius: 4px; transition: all 0.2s; }
    .nav-links a:hover, .nav-links a.active { color: white; background: #334155; }
  `]
})
export class NavComponent {}
