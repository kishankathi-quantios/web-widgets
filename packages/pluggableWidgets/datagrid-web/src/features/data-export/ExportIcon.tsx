// Klea addition: header export icon. Runs the "On export icon click" action; the action gets the grid name; file and sheet name are set by the developer in the nanoflow arguments.
import { observer } from "mobx-react-lite";
import { ReactElement } from "react";
import { useMainGate } from "../core/tokens";

export const ExportIcon = observer(function ExportIcon(): ReactElement | null {
    const { name, onExportClick, exportIconLabel } = useMainGate().props;

    if (!onExportClick) {
        return null;
    }

    const label = exportIconLabel?.value ?? "Export to Excel";

    return (
        <button
            aria-label={label}
            className="btn btn-default column-selector-button export-icon-button"
            disabled={!onExportClick.canExecute}
            onClick={() => onExportClick.execute({ gridName: name })}
            title={label}
            type="button"
        >
            <svg
                aria-hidden="true"
                focusable="false"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M9 15H2.7V1H9L12 4V8.5" strokeWidth="1" />
                <path d="M9 1V4H12" strokeWidth="1" />
                <path d="M4.9 8L7.9 11M7.9 8L4.9 11" strokeWidth="1.1" />
                <path d="M12 10.5V15M10.8 13.8L12 15L13.2 13.8" strokeWidth="1" />
            </svg>
        </button>
    );
});
