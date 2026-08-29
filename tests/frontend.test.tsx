import { describe, expect, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import { App } from "../frontend";
import { ROUNDS } from "../game";

describe("App", () => {
  test("shows the intro screen with a start button", () => {
    render(<App />);
    expect(screen.getByText("Measure Up")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Start guessing" }),
    ).toBeInTheDocument();
  });

  test("starting a game shows a category, a name and a slider", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Start guessing" }));

    expect(screen.getByLabelText("Height slider")).toBeInTheDocument();
    expect(screen.getByLabelText("Your guess in meters")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Lock in my guess" }),
    ).toBeInTheDocument();
  });

  test("locking in a guess reveals the answer, a score and a fact", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Start guessing" }));

    fireEvent.change(screen.getByLabelText("Your guess in meters"), {
      target: { value: "100" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Lock in my guess" }));

    expect(screen.getByText(/The answer:/)).toBeInTheDocument();
    expect(screen.getByText(/Your guess:/)).toBeInTheDocument();
    expect(screen.getByText(/💡/)).toBeInTheDocument();
  });

  test("plays a full game through to the summary", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Start guessing" }));

    for (let i = 0; i < ROUNDS; i++) {
      fireEvent.change(screen.getByLabelText("Your guess in meters"), {
        target: { value: String(i * 100 + 50) },
      });
      fireEvent.click(screen.getByRole("button", { name: "Lock in my guess" }));
      expect(screen.getByText(/The answer:/)).toBeInTheDocument();

      const nextButton =
        i === ROUNDS - 1
          ? screen.getByRole("button", { name: "See my score" })
          : screen.getByRole("button", { name: "Next" });
      fireEvent.click(nextButton);
    }

    expect(screen.getByText("Game over!")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Play again" }),
    ).toBeInTheDocument();
  });

  test("play again restarts at the intro-adjacent playing phase", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Start guessing" }));

    for (let i = 0; i < ROUNDS; i++) {
      fireEvent.change(screen.getByLabelText("Your guess in meters"), {
        target: { value: "300" },
      });
      fireEvent.click(screen.getByRole("button", { name: "Lock in my guess" }));
      const nextButton =
        i === ROUNDS - 1
          ? screen.getByRole("button", { name: "See my score" })
          : screen.getByRole("button", { name: "Next" });
      fireEvent.click(nextButton);
    }

    fireEvent.click(screen.getByRole("button", { name: "Play again" }));
    expect(screen.getByLabelText("Height slider")).toBeInTheDocument();
  });
});
