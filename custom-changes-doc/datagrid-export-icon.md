# Klea custom changes: Data Grid 2 header export icon

Fork of Mendix Data Grid 2 (`packages/pluggableWidgets/datagrid-web`). Widget ID is unchanged (`com.mendix.widget.web.datagrid.Datagrid`), so existing Data Grid 2 usages upgrade in place. Branch: `klea/export-icon` (merged into `main` of this fork). Never push to `mendix-upstream`.

Ticket: ADO #202953 (R&D for #201890, export to Excel per factsheet section).

## New feature

An optional Excel export icon in the grid header, directly right of the column selector (eye) icon.

- Shown only when the new property **On export icon click** is set. Grids without it look and behave as before.
- Click runs the configured action (normally a nanoflow). The action gets one argument, `gridName`: the widget name of the grid.
- Tooltip and accessible name come from **Export icon label** (default "Export to Excel"; nl_NL "Exporteren naar Excel").
- The button is disabled when the action cannot execute.
- Works with or without the column selector. Without it, the icon gets its own header cell.

The widget does not build the Excel file. The nanoflow receives `gridName` and decides file name and sheet name. In Klea, one shared nanoflow `Main.ACT_DG2_ExportToExcel(GridName, FileName, SheetName)` handles all grids.

## New properties (`Datagrid.xml`)

New property group **Export to Excel (Klea)**:

| Key | Type | Purpose |
|---|---|---|
| `onExportClick` | action (variable `gridName`) | Action run on icon click. Enables the icon. |
| `exportIconLabel` | textTemplate | Tooltip and aria-label. |

The existing `onBeforeExport` / `onAfterExport` properties moved into this group, and `filtersPlaceholder` moved up one group (no behaviour change; typings reordered to match).

## Files changed

| File | Change | Why |
|---|---|---|
| `src/Datagrid.xml` | Added the two properties and the group. | Expose the feature in Studio Pro. |
| `typings/DatagridProps.d.ts` | Added `onExportClick`, `exportIconLabel` (container and preview props); reordered `filtersPlaceholder`. | Typings follow the XML. |
| `typings/MainGateProps.ts` | Added `exportIconLabel`, `onExportClick` to the gate props. | Lets components read them from the main gate. |
| `src/features/core/configs/Datagrid.config.ts` | Added `exportIconEnabled` (= `onExportClick` is set). `selectorColumnEnabled` is now `columnsHidable \|\| onExportClick set`. | The header selector column must exist when only the export icon is on. |
| `src/features/data-export/ExportIcon.tsx` (new) | The button component. | Renders icon, label, disabled state, runs the action with `{ gridName }`. |
| `src/features/data-export/__tests__/ExportIcon.spec.tsx` (new) | Jest/RTL tests. | Covers: renders nothing without action, click runs action, grid name passed, disabled when it cannot execute, custom label. |
| `src/GridHeader.tsx` | Renders `ExportIcon` after the column selector, or in its own `column-selector` header cell if columns are not hidable. | Placement requirement. |
| `src/features/columns/ColumnSelector.tsx` | New optional `after` prop rendered after the eye button. | Puts the icon in the same header cell as the eye. |
| `src/features/columns/grid.model.ts` | Selector column width is 96px when both eye and export icon show, else 54px. | Fit two buttons. |
| `src/GridBody.tsx`, `src/RowsRenderer.tsx` | Use `selectorColumnEnabled` instead of `columnsHidable` for skeleton loader and row selector cell. | Body columns must line up with the header when only the export icon shows. |

## How it works

1. `datagridConfig` sets `exportIconEnabled` when `onExportClick` is configured, and turns on the selector column.
2. `GridHeader` renders `ExportIcon` (inside `ColumnSelector` via `after`, or in a standalone cell).
3. `ExportIcon` reads `onExportClick` and `exportIconLabel` from the main gate and calls `onExportClick.execute({ gridName: name })`.
4. The nanoflow uses `gridName` to run the export (the widget's built-in export, with `onBeforeExport` / `onAfterExport` hooks, is unchanged).

## Using it in a Mendix app

- Set **On export icon click** to call the nanoflow, with `gridName` mapped to `$<gridName>` (widget-variable SubKey `gridName`; empty gives CE0115).
- Custom-content columns are exported only if **Export value** is set. Date/number/boolean columns need an export type.
- The empty-caption action-menu column is skipped on purpose.

## Not changed

Upstream Mendix code outside the files above; styling beyond existing `column-selector` classes; version and changelog.
