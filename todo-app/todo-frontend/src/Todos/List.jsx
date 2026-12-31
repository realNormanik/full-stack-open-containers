import Todo from "./Todo";

const TodoList = ({ todos, deleteTodo, completeTodo }) => {
  if (todos.length === 0) {
    return (
      <p className="empty">
        Nothing on your list yet. Add your first todo above.
      </p>
    );
  };

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <Todo
          key={todo._id}
          todo={todo}
          deleteTodo={deleteTodo}
          completeTodo={completeTodo}
        />
      ))}
    </ul>
  );
};

export default TodoList;
