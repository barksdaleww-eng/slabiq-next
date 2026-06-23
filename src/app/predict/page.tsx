import { Metadata } from "next";
import PredictClient from "./PredictClient";

export const metadata: Metadata = {
  title: "AI Card Predictions",
  description: "Get AI-powered sports card value predictions. Claude analyzes player stats, news, and market data to forecast 1yr, 5yr, and 10yr value.",
};

export default function PredictPage() {
  return <PredictClient />;
}
