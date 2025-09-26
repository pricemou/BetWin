import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/Card";
import Button from "@/components/Button";
import { Users, Plus, Mail } from "lucide-react";

const Team = () => {
  const teamMembers = [
    { name: "Alexandra Deff", role: "Développeur Frontend", email: "alexandra@example.com", status: "Actif" },
    { name: "Edwin Adenike", role: "Développeur Backend", email: "edwin@example.com", status: "Actif" },
    { name: "Sarah Johnson", role: "Designer UI/UX", email: "sarah@example.com", status: "Absent" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Équipe</h1>
          <p className="text-gray-600 mt-1">Gérez les membres de votre équipe et la collaboration.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Ajouter un membre
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Membres de l'équipe</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {teamMembers.map((member, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{member.name}</h3>
                  <p className="text-sm text-gray-500">{member.role}</p>
                  <p className="text-sm text-gray-400">{member.email}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    member.status === "Actif" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                  }`}>
                    {member.status}
                  </span>
                  <Button size="sm" variant="outline">
                    <Mail className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Team;

