import { useEffect, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import { TodoItem } from "../components/TodoItem";
import { Link } from "react-router-dom";
import { useTodosContext } from "../TodosContext";
import styles from "../App.module.css";

function Home() {
  const [input, setInput] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [sorted, setSorted] = useState(false);

  const debouncedSearch = useDebounce(searchInput);

  const { todos, addTodo, setSearch } = useTodosContext();

  useEffect(() => {
    setSearch(debouncedSearch);
  }, [debouncedSearch, setSearch]);

  const displayed = sorted
    ? [...todos].sort((a, b) => a.title.localeCompare(b.title))
    : todos;

  return (
    <div className={styles.app}>
      <h2 className={styles.title}>Задачи</h2>

      <div className={styles.addBlock}>
        <input
          className={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Введите задачу"
        />
        <button
          className={`${styles.button} ${styles.addButton}`}
          onClick={() => {
            addTodo(input);
            setInput("");
          }}
        >
          Добавить
        </button>
      </div>

      <div className={styles.searchBlock}>
        <input
          className={styles.searchInput}
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Поиск..."
        />

        <button
          className={`${styles.sortButton} ${
            sorted ? styles.sortButtonActive : ""
          }`}
          onClick={() => setSorted((prev) => !prev)}
        >
          {sorted ? "Сортировка ВЫКЛ" : "Сортировка"}
        </button>
      </div>

      {displayed.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

export default Home;
