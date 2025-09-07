import { Component ,inject, OnInit, signal } from '@angular/core';
import { TodosService } from '../services/todos.service';
import { Todo } from '../model/todo.type';
import { TodoItemComponent } from '../components/todo-item/todo-item.component';
import { UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { filter } from 'rxjs';
import { FilterTodoPipe } from '../pipes/filter-todo.pipe';

@Component({
  selector: 'app-todos',
  imports: [TodoItemComponent,FormsModule,FilterTodoPipe],
  templateUrl: './todos.component.html',
  styleUrl: './todos.component.scss'
})
export class TodosComponent implements OnInit {
  todoService = inject(TodosService);
  todoItems = signal<Array<Todo>>([]);
  searchTerm = signal('');

  ngOnInit(): void {
    this.todoService.getTodosFromApis().pipe().subscribe({
      next: (data) => {
        this.todoItems.set(data);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
updateTodoItem(todoItem: Todo){
  this.todoItems.update((todos) => {
    return todos.map((todo) => {
      if(todo.id === todoItem.id){
        return{
          ...todo,
          completed: !todo.completed 
        }
      }
      return todo;
    });
  })
}
}