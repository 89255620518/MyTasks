import React, { useState } from 'react';
import { useTasks } from '../../contexts/tasksContexts';
import style from './tasks.module.scss';

export const MyTasks: React.FC = () => {
  const { state, addTask, toggleTask, deleteTask, setFilter, getFilteredTasks } = useTasks();
  const [newTask, setNewTask] = useState({
    title: '',
    description: ''
  });

  const handleCreateTask = () => {
    if (newTask.title.trim()) {
      addTask({
        title: newTask.title,
        description: newTask.description,
        completed: false
      });
      setNewTask({ title: '', description: '' });
    }
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div className={style.container}>
      <h1 className={style.title}>Мои задачи</h1>

      <div className={style.addTaskForm}>
        <input
          type="text"
          placeholder="Название задачи"
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          className={style.input}
        />
        <textarea
          placeholder="Описание (необязательно)"
          value={newTask.description}
          onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          className={style.textarea}
        />
        <button onClick={handleCreateTask} className={style.addButton}>
          Добавить задачу
        </button>
      </div>

      <div className={style.filters}>
        <button
          onClick={() => setFilter('all')}
          className={`${style.filterButton} ${state.filter === 'all' ? style.active : ''}`}
        >
          Все
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`${style.filterButton} ${state.filter === 'active' ? style.active : ''}`}
        >
          Активные
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`${style.filterButton} ${state.filter === 'completed' ? style.active : ''}`}
        >
          Выполненные
        </button>
      </div>

      <div className={style.tasksList}>
        {filteredTasks.length === 0 ? (
          <p className={style.emptyMessage}>Задачи не найдены</p>
        ) : (
          filteredTasks.map((task: { id: React.Key | null | undefined; completed: any; title: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; description: string | number | bigint | boolean | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | React.ReactPortal | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined; createdAt: string | number | Date; }) => (
            <div key={task.id} className={`${style.taskItem} ${task.completed ? style.completed : ''}`}>
              <div className={style.taskContent}>
                <h3 className={style.taskTitle}>{task.title}</h3>
                {task.description && (
                  <p className={style.taskDescription}>{task.description}</p>
                )}
                <span className={style.taskDate}>
                  {new Date(task.createdAt).toLocaleDateString()}
                </span>
              </div>
              <div className={style.taskActions}>
                <button
                  onClick={() => toggleTask(task.id as string)}
                  className={`${style.actionButton} ${task.completed ? style.undoButton : style.completeButton}`}
                >
                  {task.completed ? 'Отменить' : 'Выполнить'}
                </button>
                <button
                  onClick={() => deleteTask(task.id as string)}
                  className={`${style.actionButton} ${style.deleteButton}`}
                >
                  Удалить
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className={style.stats}>
        <p>Общие: {state.tasks.length}</p>
        <p>Выполнено: {state.tasks.filter(t => t.completed).length}</p>
        <p>Невыполнено: {state.tasks.filter(t => !t.completed).length}</p>
      </div>
    </div>
  );
};