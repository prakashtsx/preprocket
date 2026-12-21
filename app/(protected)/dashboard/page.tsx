import { Workspace } from "./workspace";

export const metadata = { title: "Dashboard", robots: { index: false } };

export default function DashboardPage() {
  return <Workspace active="Dashboard" />;
}
