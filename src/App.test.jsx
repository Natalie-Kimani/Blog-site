import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders blog name correctly", () => {
  render(<App />);
  expect(screen.getByText("Nate's Personal Blog")).toBeInTheDocument();
});

test("renders about section", () => {
  render(<App />);
  expect(screen.getByText(/Welcome to my personal blog/i)).toBeInTheDocument();
});

test("renders all article titles", () => {
  render(<App />);
  expect(screen.getByText("My Journey Into Web Development")).toBeInTheDocument();
  expect(screen.getByText("Why React Makes Building UIs Easier")).toBeInTheDocument();
  expect(screen.getByText("Balancing School and Coding Projects")).toBeInTheDocument();
});