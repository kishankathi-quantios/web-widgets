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
            <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M3 1.5A1.5 1.5 0 0 1 4.5 0h5.09a1.5 1.5 0 0 1 1.06.44l2.91 2.91A1.5 1.5 0 0 1 14 4.41V14.5a1.5 1.5 0 0 1-1.5 1.5h-8A1.5 1.5 0 0 1 3 14.5v-13Zm1.5-.5a.5.5 0 0 0-.5.5v13a.5.5 0 0 0 .5.5h8a.5.5 0 0 0 .5-.5V5h-2.5A1.5 1.5 0 0 1 9 3.5V1H4.5Zm5.5.2V3.5a.5.5 0 0 0 .5.5h2.3L10 1.2ZM5.5 8h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1Zm0 2.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1 0-1Z" />
            </svg>
        </button>
    );
});
