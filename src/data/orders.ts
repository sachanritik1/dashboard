import type { Order } from "../app/orders/_sections/orders-table";

const now = Date.now();

export const orders: Order[] = [
  {
    id: "#CM9801",
    user: { name: "Natali Craig" },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: now,
    status: "In Progress",
  },
  {
    id: "#CM9802",
    user: { name: "Kate Morrison" },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: now - 1 * 60 * 1000, // 1 minute ago
    status: "Complete",
  },
  {
    id: "#CM9803",
    user: { name: "Drew Cano" },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: now - 1 * 60 * 60 * 1000, // 1 hour ago
    status: "Pending",
  },
  {
    id: "#CM9804",
    user: { name: "Orlando Diggs" },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: now - 24 * 60 * 60 * 1000, // yesterday
    status: "Approved",
  },
  {
    id: "#CM9805",
    user: { name: "Andi Lane" },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    date: new Date("2023-02-02").getTime(),
    status: "Rejected",
  },
  {
    id: "#CM9806",
    user: { name: "Drew Cano" },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: now - 2 * 60 * 60 * 1000, // 2 hours ago
    status: "Pending",
  },
  {
    id: "#CM9807",
    user: { name: "Orlando Diggs" },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: now - 2 * 24 * 60 * 60 * 1000, // 2 days ago
    status: "Approved",
  },
  {
    id: "#CM9808",
    user: { name: "Andi Lane" },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    date: new Date("2023-02-02").getTime(),
    status: "Rejected",
  },
  {
    id: "#CM9809",
    user: { name: "Natali Craig" },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: now - 30 * 1000, // 30s ago
    status: "In Progress",
  },
  {
    id: "#CM9810",
    user: { name: "Kate Morrison" },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: now - 2 * 60 * 1000, // 2 minutes ago
    status: "Complete",
  },
  {
    id: "#CM9811",
    user: { name: "Drew Cano" },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: now - 90 * 60 * 1000, // 90 minutes ago
    status: "Pending",
  },
  {
    id: "#CM9812",
    user: { name: "Orlando Diggs" },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: now - 3 * 24 * 60 * 60 * 1000, // 3 days ago
    status: "Approved",
  },
];
