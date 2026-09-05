import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { BlogPostCard } from "../src/components/BlogPostCard";
it("never labels unknown access as free and uses a real post heading", () => {
  render(<BlogPostCard title="Example review" excerpt="" url="https://example.test/post" publishedAt="" publishedLabel="" tags={[]} accessLevel="unknown" />);
  expect(screen.queryByText("Free")).toBeNull();
  expect(screen.queryByText("Subscription")).toBeNull();
  expect(screen.getByRole("heading", { level: 2, name: "Example review" })).toBeTruthy();
});
