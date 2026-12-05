// Web-specific implementation with Vercel Analytics
import React from "react";
import { Analytics } from "@vercel/analytics/react";

export default function AnalyticsWrapper() {
  return <Analytics />;
}
