import { Check, Pencil, Trash2 } from 'lucide-react';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div
      className={`task-item ${task.completed ? 'task-item--completed' : ''}`}
      id={`task-${task._id}`}
    >
      <div
        className={`task-item__checkbox ${task.completed ? 'task-item__checkbox--checked' : ''}`}
        onClick={() => onToggle(task._id, !task.completed)}
        role="checkbox"
        aria-checked={task.completed}
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onToggle(task._id, !task.completed)}
      >
        {task.completed && <Check size={14} strokeWidth={3} />}
      </div>

      <span className="task-item__title">{task.title}</span>
      <span className="task-item__date">{formatDate(task.createdAt)}</span>

      <div className="task-item__actions">
        <button
          className="btn btn--ghost btn--icon"
          onClick={() => onEdit(task)}
          title="Edit task"
          aria-label="Edit task"
        >
          <Pencil size={15} />
        </button>
        <button
          className="btn btn--ghost btn--icon"
          onClick={() => onDelete(task._id)}
          title="Delete task"
          aria-label="Delete task"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
