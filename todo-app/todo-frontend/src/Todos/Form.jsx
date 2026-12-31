import { useState } from "react";

const TodoForm = ({ createTodo }) => {
  const [text, setText] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedText = text.trim();

    if (!trimmedText) {
      return;
    };

    await createTodo({ text: trimmedText });

    setText("");
  };

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <form
      className="composer"
      onSubmit={handleSubmit}
    >
      <input
        className="composer-input"
        type="text"
        name="text"
        aria-label="New todo"
        placeholder="What needs to be done?"
        value={text}
        onChange={handleChange}
      />

      <button
        className="btn btn-primary"
        type="submit"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 640 640"
          width="16"
          height="16"
          aria-hidden="true"
          fill="currentColor"
        >
          <path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z" />
        </svg>

        Add todo
      </button>
    </form>
  );
};

export default TodoForm;
