import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ExportIcon } from "../ExportIcon";

const mockProps: Record<string, unknown> = {};
jest.mock("../../core/tokens", () => ({ useMainGate: () => ({ props: mockProps }) }));

describe("ExportIcon (Klea)", () => {
    afterEach(() => Object.keys(mockProps).forEach(k => delete mockProps[k]));

    it("renders nothing without the action", () => {
        const { container } = render(<ExportIcon />);
        expect(container).toBeEmptyDOMElement();
    });

    it("runs the action on click and uses the default label", async () => {
        const execute = jest.fn();
        mockProps.onExportClick = { canExecute: true, execute };
        render(<ExportIcon />);
        await userEvent.click(screen.getByRole("button", { name: "Export to Excel" }));
        expect(execute).toHaveBeenCalledTimes(1);
    });

    it("passes the grid name to the action", async () => {
        const execute = jest.fn();
        mockProps.name = "grid1";
        mockProps.onExportClick = { canExecute: true, execute };
        render(<ExportIcon />);
        await userEvent.click(screen.getByRole("button"));
        expect(execute).toHaveBeenCalledWith({ gridName: "grid1" });
    });

    it("is disabled when the action cannot execute", () => {
        mockProps.onExportClick = { canExecute: false, execute: jest.fn() };
        mockProps.exportIconLabel = { value: "Export" };
        render(<ExportIcon />);
        expect(screen.getByRole("button", { name: "Export" })).toBeDisabled();
    });
});
