import { Injectable, signal } from '@angular/core';
import { User } from './user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private usersSignal = signal<User[]>([
    { id: 1, name: 'Arun Kumar', email: 'arun@example.com', role: 'Admin' },
    { id: 2, name: 'Priya Nair', email: 'priya@example.com', role: 'User' },
  ]);

  readonly users = this.usersSignal.asReadonly();

  addUser(name: string, email: string, role: 'Admin' | 'User') {
    const newUser: User = {
      id: Date.now(),
      name,
      email,
      role,
    };
    this.usersSignal.update((current) => [...current, newUser]);
  }

  deleteUser(id: number) {
    this.usersSignal.update((current) => current.filter((u) => u.id !== id));
  }
}
