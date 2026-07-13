import PortfolioClient from "@/components/PortfolioClient";
import { portfolio } from "@/lib/portfolio-data";

export default function Home() {
  return <PortfolioClient portfolio={portfolio} />;
}
