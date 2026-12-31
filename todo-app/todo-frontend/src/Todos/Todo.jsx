const Todo = ({ todo, deleteTodo, completeTodo }) => {
  return (
    <li className="todo">
      <span
        className="todo-mark"
        data-done={todo.done}
        aria-hidden="true"
      >
        {todo.done && (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
            width="16"
            height="16"
            fill="currentColor"
          >
            <path d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z" />
          </svg>
        )}
      </span>

      <div className="todo-body">
        <span
          className="todo-text"
          data-done={todo.done}
        >
          {todo.text}
        </span>

        <span className="todo-status">
          This todo is {todo.done ? "done" : "not done"}
        </span>
      </div>

      <div className="todo-actions">
        {!todo.done && (
          <button
            className="btn btn-soft"
            onClick={() => completeTodo(todo)}
          >
            Set as done
          </button>
        )}

        <button
          className="btn btn-danger"
          onClick={() => deleteTodo(todo)}
          aria-label="Delete todo"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 640 640"
            width="20"
            height="20"
            aria-hidden="true"
          >
            <path d="M262.2 48C248.9 48 236.9 56.3 232.2 68.8L216 112L120 112C106.7 112 96 122.7 96 136C96 149.3 106.7 160 120 160L520 160C533.3 160 544 149.3 544 136C544 122.7 533.3 112 520 112L424 112L407.8 68.8C403.1 56.3 391.2 48 377.8 48L262.2 48zM128 208L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 208L464 208L464 512C464 520.8 456.8 528 448 528L192 528C183.2 528 176 520.8 176 512L176 208L128 208zM288 280C288 266.7 277.3 256 264 256C250.7 256 240 266.7 240 280L240 456C240 469.3 250.7 480 264 480C277.3 480 288 469.3 288 456L288 280zM400 280C400 266.7 389.3 256 376 256C362.7 256 352 266.7 352 280L352 456C352 469.3 362.7 480 376 480C389.3 480 400 469.3 400 456L400 280z" />
          </svg>
        </button>
      </div>
    </li>
  );
};

export default Todo;
