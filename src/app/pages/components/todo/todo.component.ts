// todo.component.ts
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import * as TodoActions from '../../../state/todo.actions';
import { Todo } from '../../../interfaces/todo.model';

@Component({
  selector: 'app-todo',
  template: `
    <!-- Your component template here -->
  `,
})
export class TodoComponent {
//   constructor(private store: Store) {}
//   addTodo(todo: Todo) {
//     this.store.dispatch(TodoActions.addTodo({ todo }));
//   }
//   updateTodo(todo: Todo) {
//     this.store.dispatch(TodoActions.updateTodo({ todo }));
//   }
//   deleteTodo(id: number) {
//     this.store.dispatch(TodoActions.deleteTodo({ id }));
//   }
constructor(private store: Store) {}

  submitTodo(title: string) {
    if (!title.trim()) return;
    
    const newTodo: Todo = {
      id: Date.now(), // Quick client-side ID generation
      title: title,
      completed: false
    };

    this.store.dispatch(TodoActions.addTodo({ todo: newTodo }));
  }
}