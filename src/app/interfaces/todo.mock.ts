// todo.mock.ts
import { Todo } from './todo.model';

export const MOCK_TODOS: Todo[] = [
  {
    id: 1,
    title: 'Learn NgRx state management architectural patterns',
    completed: true,
  },
  {
    id: 2,
    title: 'Build the Angular HTML component templates',
    completed: false,
  },
  {
    id: 3,
    title: 'Write unit tests for reducers and effects',
    completed: false,
  },
  {
    id: 4,
    title: 'Deploy the production-ready application',
    completed: false,
  },
];