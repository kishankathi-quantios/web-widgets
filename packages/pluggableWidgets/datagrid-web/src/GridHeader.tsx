import { ReactElement, useState } from "react";
import { ColumnProvider } from "./features/columns/ColumnProvider";
import { ColumnResizer } from "./features/columns/ColumnResizer";
import { ColumnSelector } from "./features/columns/ColumnSelector";
import { ColumnId } from "./features/columns/GridColumn";
import { Header } from "./features/columns/Header";
import { useColumnsStore } from "./features/columns/tokens";
import { useDatagridConfig } from "./features/core/tokens";
import { ExportIcon } from "./features/data-export/ExportIcon";
import { HeaderSkeletonLoader } from "./features/datasource/loader/HeaderSkeletonLoader";
import { useGridSizeStore } from "./features/pagination/tokens";
import { CheckboxColumnHeader } from "./features/selection/CheckboxColumnHeader";

export function GridHeader(): ReactElement {
    const { columnsHidable, exportIconEnabled, id: gridId } = useDatagridConfig();
    const columnsStore = useColumnsStore();
    const gridSizeStore = useGridSizeStore();
    const columns = columnsStore.visibleColumns;
    const [dragOver, setDragOver] = useState<[ColumnId, "before" | "after"] | undefined>(undefined);
    const [isDragging, setIsDragging] = useState<[ColumnId | undefined, ColumnId, ColumnId | undefined] | undefined>();

    if (!columnsStore.loaded) {
        return <HeaderSkeletonLoader size={columns.length} />;
    }

    return (
        <div className="widget-datagrid-grid-head" role="rowgroup" ref={gridSizeStore.gridHeaderRef}>
            <div key="headers_row" className="tr" role="row">
                <CheckboxColumnHeader key="headers_column_select_all" />
                {columns.map(column => (
                    <ColumnProvider column={column} key={`${column.columnId}`}>
                        <Header
                            dropTarget={dragOver}
                            isDragging={isDragging}
                            resizer={
                                <ColumnResizer
                                    onResizeStart={() => columnsStore.setIsResizing(true)}
                                    onResizeEnds={() => columnsStore.setIsResizing(false)}
                                    setColumnWidth={(width: number) => column.setSize(width)}
                                />
                            }
                            setDropTarget={setDragOver}
                            setIsDragging={setIsDragging}
                        />
                    </ColumnProvider>
                ))}
                {columnsHidable && (
                    <ColumnSelector
                        key="headers_column_selector"
                        after={exportIconEnabled ? <ExportIcon /> : undefined}
                        columns={columnsStore.availableColumns}
                        id={gridId}
                        visibleLength={columns.length}
                    />
                )}
                {!columnsHidable && exportIconEnabled && (
                    <div key="headers_export_icon" className="th column-selector" role="columnheader">
                        <div className="column-selector-content">
                            <ExportIcon />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
