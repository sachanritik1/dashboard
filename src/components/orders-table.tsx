"use client";

import * as React from "react";
import {
  ColumnDef,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  flexRender,
} from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  IconChevronLeft,
  IconChevronRight,
  IconDotsVertical,
  IconPlus,
  IconFilter,
  IconSortAscending,
  IconCalendar,
} from "@tabler/icons-react";

export type Order = {
  id: string;
  user: { name: string; avatar?: string };
  project: string;
  address: string;
  date: string;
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
          <Avatar className="size-6">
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
    cell: ({ getValue }) => (
      <div className="flex items-center gap-2 text-muted-foreground">
        <IconCalendar className="size-4" />
        <span>{getValue() as string}</span>
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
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
  {
    id: "actions",
    enableHiding: false,
    cell: () => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="size-8 text-muted-foreground"
          >
            <IconDotsVertical />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem>View</DropdownMenuItem>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];

export function OrdersTable({ data }: { data: Order[] }) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<string>("all");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return data
      .filter((r) => (status === "all" ? true : r.status === status))
      .filter((r) =>
        q
          ? r.id.toLowerCase().includes(q) ||
            r.user.name.toLowerCase().includes(q) ||
            r.project.toLowerCase().includes(q) ||
            r.address.toLowerCase().includes(q) ||
            r.status.toLowerCase().includes(q)
          : true
      );
  }, [data, query, status]);

  const table = useReactTable({
    data: filtered,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-4 lg:px-0">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline">
            <IconPlus />
            Add
          </Button>
          <Button size="sm" variant="outline" className="hidden sm:flex">
            <IconFilter />
            Filter
          </Button>
          <Button size="sm" variant="outline" className="hidden sm:flex">
            <IconSortAscending />
            Sort
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-36" size="sm">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent side="top">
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
                <SelectItem key={s} value={s}>
                  {s[0].toUpperCase() + s.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Input
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-64"
            aria-label="Search orders"
          />
        </div>
      </div>
      <div className="overflow-hidden rounded-lg border">
        <Table role="table" aria-label="Orders list">
          <TableHeader className="bg-muted">
            {table.getHeaderGroups().map((hg) => (
              <TableRow key={hg.id}>
                {hg.headers.map((h) => (
                  <TableHead
                    key={h.id}
                    onClick={h.column.getToggleSortingHandler?.()}
                    className="cursor-pointer select-none"
                  >
                    {h.isPlaceholder
                      ? null
                      : typeof h.column.columnDef.header === "function"
                      ? flexRender(h.column.columnDef.header, h.getContext())
                      : (h.column.columnDef.header as string)}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow
                key={row.id}
                className="transition-colors hover:bg-muted/50"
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
      <div className="flex items-center justify-end gap-2">
        <Select
          value={(table.getState().pagination.pageIndex + 1).toString()}
          onValueChange={(v) => table.setPageIndex(Number(v) - 1)}
        >
          <SelectTrigger className="w-16" size="sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent side="top">
            {Array.from({ length: table.getPageCount() }, (_, i) => (
              <SelectItem key={i} value={(i + 1).toString()}>
                {i + 1}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
      </div>
    </div>
  );
}
