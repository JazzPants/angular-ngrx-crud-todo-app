// todo.component.ts
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import * as TodoActions from './todo.actions';
import { Todo } from './todo.model';

@Component({
  selector: 'app-todo',
  template: `
    <!-- Your component template here -->
  `,
})
export class TodoComponent {
  constructor(private store: Store) {}
  addTodo(todo: Todo) {
    this.store.dispatch(TodoActions.addTodo({ todo }));
  }
  updateTodo(todo: Todo) {
    this.store.dispatch(TodoActions.updateTodo({ todo }));
  }
  deleteTodo(id: number) {
    this.store.dispatch(TodoActions.deleteTodo({ id }));
  }
}