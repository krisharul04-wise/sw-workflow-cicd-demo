import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from './user.service';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div style="max-width: 540px; margin: 2rem auto; padding: 1.5rem; background: #fff; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); font-family: sans-serif;">
      <h2 style="margin-top: 0;">User Management (Angular 21)</h2>

      <form (ngSubmit)="onSubmit()" style="display: flex; gap: 8px; margin-bottom: 1.5rem; flex-wrap: wrap;">
        <input
          type="text"
          placeholder="Name"
          [(ngModel)]="name"
          name="name"
          required
          style="flex: 1; padding: 6px 10px;"
        />
        <input
          type="email"
          placeholder="Email"
          [(ngModel)]="email"
          name="email"
          required
          style="flex: 1; padding: 6px 10px;"
        />
        <select [(ngModel)]="role" name="role" style="padding: 6px 10px;">
          <option value="User">User</option>
          <option value="Admin">Admin</option>
        </select>
        <button type="submit" style="padding: 6px 14px; cursor: pointer;">Add</button>
      </form>

      <ul style="list-style: none; padding: 0; margin: 0;">
        @for (user of userService.users(); track user.id) {
          <li style="display: flex; justify-content: space-between; align-items: center; padding: 10px 4px; border-bottom: 1px solid #e5e7eb;">
            <div>
              <strong>{{ user.name }}</strong> <span style="font-size: 0.85em; color: #4b5563;">({{ user.role }})</span><br />
              <small style="color: #6b7280;">{{ user.email }}</small>
            </div>
            <button (click)="userService.deleteUser(user.id)" style="color: #dc2626; background: none; border: 1px solid #fca5a5; border-radius: 4px; padding: 4px 8px; cursor: pointer;">
              Delete
            </button>
          </li>
        } @empty {
          <p style="color: #6b7280;">No users found. Add one above!</p>
        }
      </ul>
    </div>
  `,
})
export class UserListComponent {
  protected userService = inject(UserService);

  name = signal('');
  email = signal('');
  role = signal<'Admin' | 'User'>('User');

  onSubmit() {
    if (!this.name().trim() || !this.email().trim()) return;
    this.userService.addUser(this.name(), this.email(), this.role());
    this.name.set('');
    this.email.set('');
    console.log('tets')
  }
}
