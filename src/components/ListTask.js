import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../redux/actions';
import Task from './Task';

function ListTask() {
  const todos = useSelector(state => state.todos);
  const filter = useSelector(state => state.filter);
  const dispatch = useDispatch();

  const filteredTodos = todos.filter(todo => {
    if (filter === 'done') return todo.isDone;
    if (filter === 'not') return !todo.isDone;
    return true; // 'all'
  });

  return (
    <div className="list-task">
      <div className="filter-buttons">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => dispatch(setFilter('all'))}
        >
          All
        </button>
        <button 
          className={filter === 'done' ? 'active' : ''}
          onClick={() => dispatch(setFilter('done'))}
        >
          Done
        </button>
        <button 
          className={filter === 'not' ? 'active' : ''}
          onClick={() => dispatch(setFilter('not'))}
        >
          Not Done
        </button>
      </div>

      <div className="tasks">
        {filteredTodos.length === 0 ? (
          <p>No tasks to display</p>
        ) : (
          filteredTodos.map(todo => (
            <Task key={todo.id} task={todo} />
          ))
        )}
      </div>
    </div>
  );
}

export default ListTask;