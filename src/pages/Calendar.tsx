import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/Card";
import Button from "@/components/Button";
import { Calendar, Plus, Clock } from "lucide-react";

const CalendarPage = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Calendrier</h1>
          <p className="text-gray-600 mt-1">Planifiez et gérez vos événements.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Ajouter un événement
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Événements à venir</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
              <Calendar className="w-5 h-5 text-green-600" />
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Réunion d'équipe</h3>
                <p className="text-sm text-gray-500">15 déc. 2024 à 14h00</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Date limite du projet</h3>
                <p className="text-sm text-gray-500">20 déc. 2024 à 17h00</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CalendarPage;

