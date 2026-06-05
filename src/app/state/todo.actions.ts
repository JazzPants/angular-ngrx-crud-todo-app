// todo.actions.ts
import { createAction, props } from '@ngrx/store';
import { Todo } from '../interfaces/todo.model';

export const addTodo = createAction('[Todo] Add', props<{ todo: Todo }>());
export const updateTodo = createAction('[Todo] Update', props<{ todo: Todo }>());
export const deleteTodo = createAction('[Todo] Delete', props<{ id: number }>());