import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import "./TodoList.css";

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

interface Props {
  filter: "all" | "completed" | "active";
}

const TodoList: React.FC<Props> = ({ filter }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
    const [currentFilter, setCurrentFilter] = useState<"all" | "completed" | "active">("all");

  // Lấy dữ liệu từ API
  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:3000/todos");
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Lọc công việc theo filter
    const filtered = todos.filter((todo) => {
        if (currentFilter === "completed") return todo.completed;
        if (currentFilter === "active") return !todo.completed;
        return true;
    }); 


  // Thêm công việc
  const handleAdd = async () => {
    const title = newTitle.trim();

    if (!title) {
      setError("Tên công việc không được để trống!");
      return;
    }
    if (todos.some((t) => t.title.toLowerCase() === title.toLowerCase())) {
      setError("Tên công việc đã tồn tại!");
      return;
    }

    try {
      await axios.post("http://localhost:3000/todos", {
        title,
        completed: false,
      });
      setNewTitle("");
      setError("");
      inputRef.current?.focus();
      fetchTodos();
    } catch (err) {
      console.error("Lỗi khi thêm:", err);
    }
  };

  // Mở modal xác nhận xóa
  const openDeleteModal = (id: number) => {
    setDeleteId(id);
    setShowModal(true);
  };

  // Xác nhận xóa
  const handleConfirmDelete = async () => {
    if (deleteId === null) return;
    try {
      await axios.delete(`http://localhost:3000/todos/${deleteId}`);
      setShowModal(false);
      setDeleteId(null);
      fetchTodos();
    } catch (err) {
      console.error("Lỗi khi xóa:", err);
    }
  };

  return (
    <div className="todo-container">
      {/* input thêm công việc */}
      <div className="todo-input">
        <input
          ref={inputRef}
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Nhập tên công việc"
        />
        <button onClick={handleAdd}>Thêm công việc</button>
      </div>
      {error && <p className="error-text">{error}</p>}

      {/* filter buttons ngay dưới input */}
        <div className="todo-filter">
            <button
                className={currentFilter === "all" ? "active" : ""}
                onClick={() => setCurrentFilter("all")}
            >
                Tất cả
            </button>
            <button
                className={currentFilter === "completed" ? "active" : ""}
                onClick={() => setCurrentFilter("completed")}
            >
                Hoàn thành
            </button>
            <button
                className={currentFilter === "active" ? "active" : ""}
                onClick={() => setCurrentFilter("active")}
            >
                Đang thực hiện
            </button>
        </div>

      {/* danh sách công việc */}
      <ul className="todo-list">
        {filtered.map((todo) => (
          <li key={todo.id} className="todo-item">
            <div className="todo-left">
              <input type="checkbox" checked={todo.completed} readOnly />
              <span className={`todo-title ${todo.completed ? "completed" : ""}`}>
                {todo.title}
              </span>
            </div>
            <div className="todo-actions">
              <button className="edit">✏️</button>
              <button className="delete" onClick={() => openDeleteModal(todo.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>

      {/* footer xóa */}
      <div className="todo-footer">
        <button>Xoá công việc hoàn thành</button>
        <button>Xoá tất cả công việc</button>
      </div>

      {/* Modal xác nhận xóa */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Bạn có chắc muốn xóa công việc này?</h3>
            <div className="modal-actions">
              <button onClick={() => setShowModal(false)}>Hủy</button>
              <button className="delete" onClick={handleConfirmDelete}>
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoList;