"use client";

import * as React from "react";
import {
  ColumnDef,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  useReactTable,
  flexRender,
} from "@tanstack/react-table";
import type {
  ColumnFiltersState,
  FilterFn,
  SortingState,
} from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
// Removed Select-based status filter; using dropdown menu on filter icon instead
import {
  IconChevronLeft,
  IconChevronRight,
  IconChevronUp,
  IconChevronDown,
  IconPlus,
  IconFilter,
  IconCalendar,
} from "@tabler/icons-react";
import { ArrowDownUp } from "lucide-react";
import { formatTimeAgo, formatShortDate } from "@/lib/time";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type Order = {
  id: string;
  user: { name: string; avatar?: string };
  project: string;
  address: string;
  // unix ms timestamp
  date: number;
  status: "In Progress" | "Complete" | "Pending" | "Approved" | "Rejected";
};

const StatusDot: React.FC<{ status: Order["status"] }> = ({ status }) => {
  const color =
    status === "In Progress"
      ? "bg-blue-500"
      : status === "Complete"
      ? "bg-green-500"
      : status === "Pending"
      ? "bg-sky-400"
      : status === "Approved"
      ? "bg-amber-500"
      : "bg-stone-400";
  return (
    <span
      aria-hidden
      className={`mr-2 inline-block size-2 rounded-full ${color}`}
    />
  );
};

// Column filter for exact status match
const statusFilterFn: FilterFn<Order> = (row, columnId, filterValue) => {
  if (!filterValue) return true;
  return String(row.getValue(columnId)) === String(filterValue);
};

// Global search across multiple fields, including formatted dates
const globalFilterFn: FilterFn<Order> = (row, _columnId, filterValue) => {
  const q = String(filterValue ?? "")
    .trim()
    .toLowerCase();
  if (!q) return true;
  const r = row.original;
  const formattedDate = `${formatTimeAgo(r.date)} ${formatShortDate(
    r.date
  )}`.toLowerCase();
  return (
    r.id.toLowerCase().includes(q) ||
    r.user.name.toLowerCase().includes(q) ||
    r.project.toLowerCase().includes(q) ||
    r.address.toLowerCase().includes(q) ||
    r.status.toLowerCase().includes(q) ||
    formattedDate.includes(q)
  );
};

const columns: ColumnDef<Order>[] = [
  {
    accessorKey: "id",
    header: "Order ID",
    cell: ({ getValue }) => (
      <span className="font-medium">{getValue() as string}</span>
    ),
  },
  {
    accessorKey: "user",
    header: "User",
    cell: ({ row }) => {
      const user = row.original.user;
      const initials = user.name
        .split(" ")
        .map((s) => s[0])
        .join("")
        .slice(0, 2);
      return (
        <div className="flex items-center gap-2">
          <Avatar className="size-8">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <span>{user.name}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "project",
    header: "Project",
  },
  {
    accessorKey: "address",
    header: "Address",
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ getValue }) => {
      const ts = getValue() as number;
      return (
        <div className="flex items-center gap-2 text-muted-foreground">
          <IconCalendar className="size-4" />
          <div className="flex flex-col">
            <span>{formatTimeAgo(ts)}</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    filterFn: statusFilterFn,
    cell: ({ getValue }) => {
      const status = getValue() as Order["status"];
      return (
        <Badge variant="outline" className="px-2 py-0.5">
          <StatusDot status={status} />
          {status}
        </Badge>
      );
    },
  },
];

export function OrdersTable({ data }: { data: Order[] }) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<string>("all");
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [rowSelection, setRowSelection] = React.useState<
    Record<string, boolean>
  >({});

  // Selection column for checkboxes
  const columnsWithSelect = React.useMemo(() => {
    const selectionColumn: ColumnDef<Order> = {
      id: "select",
      header: ({ table }) => {
        const selection = table.getState().rowSelection as Record<
          string,
          boolean
        >;
        const visible = table.getRowModel().rows;
        const allVisibleSelected =
          visible.length > 0 && visible.every((r) => selection?.[r.id]);
        const someVisibleSelected =
          !allVisibleSelected && visible.some((r) => selection?.[r.id]);
        return (
          <Checkbox
            aria-label="Select all"
            checked={
              allVisibleSelected
                ? true
                : someVisibleSelected
                ? "indeterminate"
                : false
            }
            onClick={(e: React.MouseEvent) => e.stopPropagation()}
            onCheckedChange={() => {
              setRowSelection((prev) => {
                const next = { ...(prev as Record<string, boolean>) };
                const currentlyAll =
                  visible.length > 0 && visible.every((r) => next[r.id]);
                if (currentlyAll) {
                  visible.forEach((r) => {
                    delete next[r.id];
                  });
                } else {
                  visible.forEach((r) => {
                    next[r.id] = true;
                  });
                }
                return next;
              });
            }}
          />
        );
      },
      cell: ({ row }) => (
        <Checkbox
          aria-label={`Select row ${row.id}`}
          checked={row.getIsSelected()}
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
          onCheckedChange={(val) => {
            // Use tanstack's toggleSelected API when available
            if (typeof row.toggleSelected === "function") {
              row.toggleSelected(val === true);
              return;
            }
            // Fallback: toggle in local state
            setRowSelection((prev) => {
              const copy = { ...(prev as Record<string, boolean>) };
              if (val === true) copy[row.id] = true;
              else delete copy[row.id];
              return copy;
            });
          }}
        />
      ),
      enableSorting: false,
    };

    return [selectionColumn, ...columns];
  }, []);

  const table = useReactTable({
    data,
    columns: columnsWithSelect,
    state: { sorting, columnFilters, globalFilter: query, rowSelection },
    enableRowSelection: true,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn,
  });

  return (
    <div className="space-y-3">
      <h2>Order List</h2>
      <div className="flex items-center justify-between bg-accent rounded-lg p-2">
        <div className="flex items-center gap-1 sm:gap-2">
          <Button variant="ghost">
            <IconPlus />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" aria-label="Filter">
                <IconFilter />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" side="bottom">
              <DropdownMenuLabel>Status</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                value={status}
                onValueChange={(val) => {
                  setStatus(val);
                  const col = table.getColumn("status");
                  if (col) col.setFilterValue(val === "all" ? undefined : val);
                }}
              >
                {(
                  [
                    "all",
                    "In Progress",
                    "Complete",
                    "Pending",
                    "Approved",
                    "Rejected",
                  ] as const
                ).map((s) => (
                  <DropdownMenuRadioItem key={s} value={s}>
                    {s !== "all" ? (
                      <StatusDot status={s as Order["status"]} />
                    ) : null}
                    {s[0].toUpperCase() + s.slice(1)}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost">
            <ArrowDownUp />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Input
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-42 sm:w-64 h-8"
            aria-label="Search orders"
          />
        </div>
      </div>
      <div className="overflow-hidden">
        <Table role="table" aria-label="Orders list">
          <TableHeader className="bg-none">
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((h) => (
                  <TableHead
                    key={h.id}
                    onClick={h.column.getToggleSortingHandler?.()}
                    className={`select-none ${
                      h.column.getCanSort() ? "cursor-pointer" : ""
                    }`}
                    aria-sort={
                      h.column.getIsSorted()
                        ? h.column.getIsSorted() === "asc"
                          ? "ascending"
                          : "descending"
                        : undefined
                    }
                  >
                    <div className="flex items-center gap-2">
                      {h.isPlaceholder
                        ? null
                        : typeof h.column.columnDef.header === "function"
                        ? flexRender(h.column.columnDef.header, h.getContext())
                        : (h.column.columnDef.header as string)}

                      {/* Sorting indicators: show a faint combined icon when sortable, and chevrons when actively sorted */}
                      {h.column.getCanSort() ? (
                        h.column.getIsSorted() ? (
                          h.column.getIsSorted() === "asc" ? (
                            <IconChevronUp className="size-4 text-muted-foreground" />
                          ) : (
                            <IconChevronDown className="size-4 text-muted-foreground" />
                          )
                        ) : (
                          <ArrowDownUp className="size-4 text-muted-foreground opacity-60" />
                        )
                      ) : null}
                    </div>
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                className="transition-colors border-none hover:bg-muted/50"
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end">
        <nav
          className="flex items-center gap-4"
          role="navigation"
          aria-label="Pagination"
        >
          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            aria-label="Previous page"
          >
            <IconChevronLeft />
          </Button>

          <ul className="flex items-center gap-3" role="list">
            {(() => {
              const current = table.getState().pagination.pageIndex;
              const pageCount = table.getPageCount();

              // Show up to 5 page buttons centered around the current page
              const maxButtons = 5;
              let start = Math.max(0, current - Math.floor(maxButtons / 2));
              let end = start + maxButtons - 1;
              if (end > pageCount - 1) {
                end = pageCount - 1;
                start = Math.max(0, end - (maxButtons - 1));
              }

              const items: number[] = [];
              for (let i = start; i <= end; i++) items.push(i);

              return items.map((p) => {
                const isActive = p === current;
                return (
                  <li key={p} role="listitem">
                    <Button
                      variant={isActive ? "ghost" : "outline"}
                      className={`h-10 w-10 rounded-md ${
                        isActive ? "bg-muted text-black dark:text-white" : ""
                      }`}
                      onClick={() => table.setPageIndex(p)}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {p + 1}
                    </Button>
                  </li>
                );
              });
            })()}
          </ul>

          <Button
            variant="outline"
            size="icon"
            className="size-8"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            aria-label="Next page"
          >
            <IconChevronRight />
          </Button>
        </nav>
      </div>
    </div>
  );
}
