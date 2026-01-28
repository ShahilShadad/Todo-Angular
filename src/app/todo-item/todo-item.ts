import { Component, Input, Output, EventEmitter } from '@angular/core';

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [],
  templateUrl: './todo-item.html',
  styleUrls: ['./todo-item.css']
})
export class TodoItem {
  @Input() todo!: Todo; // Recibe un todo del padre
  @Output() toggle = new EventEmitter<number>(); // Para marcar completado
  @Output() delete = new EventEmitter<number>(); // Para eliminar

  onToggle() {
    this.toggle.emit(this.todo.id);
  }

  onDelete() {
    this.delete.emit(this.todo.id);
  }
}


