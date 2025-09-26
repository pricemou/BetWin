import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/Card";
import { BarChartComponent, PieChartComponent } from "@/components/Chart";

const Analytics = () => {
  const data = [
    { name: "Jan", value: 40 },
    { name: "Feb", value: 30 },
    { name: "Mar", value: 20 },
    { name: "Apr", value: 27 },
    { name: "May", value: 18 },
    { name: "Jun", value: 23 },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytiques</h1>
        <p className="text-gray-600 mt-1">Suivez les performances et les insights de vos projets.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance des projets</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChartComponent data={data} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Répartition des tâches</CardTitle>
          </CardHeader>
          <CardContent>
            <PieChartComponent data={[{name: "Terminées", value: 75}, {name: "En attente", value: 25}]} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;

