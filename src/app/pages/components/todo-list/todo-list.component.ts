// todo-list.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { Store, select } from '@ngrx/store';
import { Observable } from 'rxjs';
import { Todo } from '../../../interfaces/todo.model'
import { selectTodos } from '../../../state/todo.selector';
import * as TodoActions from '../../../state/todo.actions'

@Component({
  selector: 'app-todo-list',
  template: `
    <!-- Your component template here -->
  `,
})
export class TodoListComponent {
    private store = inject(Store);
//   todos$: Observable<Todo[]> = this.store.pipe(select(selectTodos));
//   constructor(private store: Store) {}
//   ngOnInit() {
//     // Dispatch an action to load todos if required
//   }
// Using the selector we created to stream data into the template
  todos$: Observable<Todo[]> = this.store.pipe(select(selectTodos));

//   constructor(private store: Store) {}

  toggleComplete(todo: Todo) {
    const updatedTodo: Todo = {
      ...todo,
      completed: !todo.completed
    };
    this.store.dispatch(TodoActions.updateTodo({ todo: updatedTodo }));
  }

  deleteTodo(id: number) {
    this.store.dispatch(TodoActions.deleteTodo({ id }));
  }
}