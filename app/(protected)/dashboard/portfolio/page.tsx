import { Workspace } from "../workspace";

export const metadata = { title: "Portfolio", robots: { index: false } };

export default function PortfolioPage() {
  return <Workspace active="Portfolio" />;
}
