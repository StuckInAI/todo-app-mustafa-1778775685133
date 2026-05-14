import { useState } from 'react';
import { Trash2, Pencil, Check, X } from 'lucide-react';
import { Todo } from '@/types';
import styles from './TodoItem.module.css';
import clsx from 'clsx';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

const priorityColors: Record<string, string> = {
  low: '#22c55e',
  medium: '#f59e0b',
  high: '#ef4444',
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleEditSubmit(): void {
    if (editText.trim()) {
      onEdit(todo.id, editText);
    } else {
      setEditText(todo.text);
    }
    setEditing(false);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>): void {
    if (e.key === 'Enter') handleEditSubmit();
    if (e.key === 'Escape') {
      setEditText(todo.text);
      setEditing(false);
    }
  }

  return (
    <li className={clsx(styles.item, { [styles.completed]: todo.completed })}>
      <span
        className={styles.priorityDot}
        style={{ background: priorityColors[todo.priority] }}
        title={`Priority: ${todo.priority}`}
      />

      <button
        className={clsx(styles.checkbox, { [styles.checkboxChecked]: todo.completed })}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as active' : 'Mark as completed'}
      >
        {todo.completed && <Check size={13} strokeWidth={3} />}
      </button>

      {editing ? (
        <input
          className={styles.editInput}
          value={editText}
          autoFocus
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
          onBlur={handleEditSubmit}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <span
          className={styles.text}
          onDoubleClick={() => !todo.completed && setEditing(true)}
          title={todo.completed ? undefined : 'Double-click to edit'}
        >
          {todo.text}
        </span>
      )}

      <div className={styles.actions}>
        {!todo.completed && !editing && (
          <button
            className={styles.editBtn}
            onClick={() => setEditing(true)}
            aria-label="Edit todo"
          >
            <Pencil size={15} />
          </button>
        )}
        {editing && (
          <button
            className={styles.cancelBtn}
            onClick={() => { setEditText(todo.text); setEditing(false); }}
            aria-label="Cancel edit"
          >
            <X size={15} />
          </button>
        )}
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(todo.id)}
          aria-label="Delete todo"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </li>
  );
}
