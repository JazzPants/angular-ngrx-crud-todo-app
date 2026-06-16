// todo.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Todo } from '../../app/interfaces/todo.model';
import { MOCK_TODOS } from '../../app/interfaces/todo.mock';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  getTodos(): Observable<Todo[]> {
    // of() turns the mock array into an Observable stream, simulating an HTTP request
    return of(MOCK_TODOS);
  }
}