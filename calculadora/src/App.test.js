import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import CalculatorsApp from "./CalculatorsApp";

const originalFetch = global.fetch;

afterEach(() => {
  global.fetch = originalFetch;
});
