import styles from './TodoItem.module.css';
import { Link } from 'react-router-dom';

export const TodoItem = ({ todo }) => {
  return (
    <Link to={`/task/${todo.id}`} className={styles.link}>
      <div className={styles.todo}>
        {todo.title}
      </div>
    </Link>
  );
};