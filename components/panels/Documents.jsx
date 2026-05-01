"use client";

import { Card, Badge } from "@/components/Card";
import { documents } from "@/data/trip";

const statusVariant = (s) => {
  if (s === "valid" || s === "yes" || s === "eTA approved") return "paid";
  if (s === "renewing" || s === "scheduled" || s === "eTA pending") return "partial";
  if (s === "no" || s === "not started") return "red";
  return "neutral";
};

export default function Documents() {
  const issues = documents.filter(
    (d) =>
      d.passport !== "valid" ||
      d.visa !== "eTA approved" ||
      d.yellowFever === "scheduled" ||
      d.insurance === "no"
  ).length;

  return (
    <div className="space-y-4">
      <Card title={`Document compliance · ${issues} guests with open items`}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-text-secondary text-[11px] uppercase tracking-wider border-b border-border">
                <th className="text-left py-2 px-3 font-medium">Guest</th>
                <th className="text-left py-2 px-3 font-medium">Passport</th>
                <th className="text-left py-2 px-3 font-medium">Visa / eTA</th>
                <th className="text-left py-2 px-3 font-medium">Yellow fever</th>
                <th className="text-left py-2 px-3 font-medium">Insurance</th>
              </tr>
            </thead>
            <tbody>
              {documents.map((d) => (
                <tr key={d.guest} className="border-b border-border/50 hover:bg-bg-hover">
                  <td className="py-3 px-3 font-medium">{d.guest}</td>
                  <td className="py-3 px-3"><Badge variant={statusVariant(d.passport)}>{d.passport}</Badge></td>
                  <td className="py-3 px-3"><Badge variant={statusVariant(d.visa)}>{d.visa}</Badge></td>
                  <td className="py-3 px-3"><Badge variant={statusVariant(d.yellowFever)}>{d.yellowFever}</Badge></td>
                  <td className="py-3 px-3"><Badge variant={statusVariant(d.insurance)}>{d.insurance}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
