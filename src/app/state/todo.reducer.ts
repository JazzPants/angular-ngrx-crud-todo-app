// todo.reducer.ts
import { createReducer, on } from '@ngrx/store';
import * as TodoActions from './todo.actions';
import { Todo } from '../interfaces/todo.model';

export const initialState: Todo[] = [];
export const todoReducer = createReducer(
  initialState,
  on(TodoActions.addTodo, (state, { todo }) => [...state, todo]),
  on(TodoActions.updateTodo, (state, { todo }) =>
    state.map((t) => (t.id === todo.id ? { ...t, ...todo } : t))
  ),
  on(TodoActions.deleteTodo, (state, { id }) => state.filter((t) => t.id !== id))
);