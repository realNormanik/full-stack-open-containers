// @vitest-environment jsdom
import { afterEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import Todo from "./Todo";

afterEach(cleanup);

test("shows an unfinished todo and allows completing it", () => {
  const todo = { _id: "1", text: "Learn containers", done: false };
  const completeTodo = vi.fn();
  render(<Todo todo={todo} deleteTodo={vi.fn()} completeTodo={completeTodo} />);

  expect(screen.getByText("Learn containers")).toBeTruthy();
  expect(screen.getByText("This todo is not done")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Set as done" }));
  expect(completeTodo).toHaveBeenCalledWith(todo);
});

test("a finished todo can only be deleted", () => {
  const todo = { _id: "2", text: "Write code", done: true };
  const deleteTodo = vi.fn();
  render(<Todo todo={todo} deleteTodo={deleteTodo} completeTodo={vi.fn()} />);

  expect(screen.queryByRole("button", { name: "Set as done" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Delete" }));
  expect(deleteTodo).toHaveBeenCalledWith(todo);
});