import {
  Children,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { TODOS_URL } from "./api/api";

const TodosContext = createContext();

export const TodosProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchTodos();
  }, [search]);

  const fetchTodos = async () => {
    try {
      setIsLoaded(true);
      setError("");

      const url = search ? `${TODOS_URL}?q=${search}` : TODOS_URL;

      const res = await fetch(url);
      if (!res.ok) throw new Error("Ошибка загрузки");

      const data = await res.json();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoaded(false);
    }
  };

  const addTodo = async (title) => {
    if (!title.trim()) return;

    try {
      setIsLoaded(true);
      setError("");

      const res = await fetch(TODOS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });

      if (!res.ok) throw new Error("Ошибка добавления");

      const newTodo = await res.json();
      setTodos((prev) => [...prev, newTodo]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoaded(false);
    }
  };

  const deleteTodo = async (id) => {
    try {
      setIsLoaded(true);
      setError("");

      const res = await fetch(`${TODOS_URL}/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Ошибка удаления");

      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoaded(false);
    }
  };

  const updateTodo = async (id, title) => {
    if (!title.trim()) return;

    try {
      setIsLoaded(true);
      setError("");

      const res = await fetch(`${TODOS_URL}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });

      if (!res.ok) throw new Error("Ошибка редактирования");

      const updated = await res.json();

      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? { ...todo, ...updated } : todo)),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoaded(false);
    }
  };

  return (
    <TodosContext
      value={{
        todos,
        isLoaded,
        error,
        addTodo,
        deleteTodo,
        updateTodo,
        setSearch,
      }}
    >
      {children}
    </TodosContext>
  );
};

export const useTodosContext = () => useContext(TodosContext)
