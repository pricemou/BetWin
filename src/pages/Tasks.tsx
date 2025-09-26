import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/Card";
import Button from "@/components/Button";
import { CheckSquare, Plus } from "lucide-react";

const Tasks = () => {
  const tasks = [
    { id: 1, title: "Complete API documentation", priority: "High", dueDate: "Dec 15, 2024", completed: false },
    { id: 2, title: "Review pull requests", priority: "Medium", dueDate: "Dec 16, 2024", completed: true },
    { id: 3, title: "Update user interface", priority: "Low", dueDate: "Dec 20, 2024", completed: false },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
        <h1 className="text-3xl font-bold text-gray-900">Tâches</h1>
        <p className="text-gray-600 mt-1">Gérez et suivez vos tâches efficacement.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Ajouter une tâche
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des tâches</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg">
                <CheckSquare className={`w-5 h-5 ${task.completed ? "text-green-600" : "text-gray-400"}`} />
                <div className="flex-1">
                  <h3 className={`font-medium ${task.completed ? "line-through text-gray-500" : "text-gray-900"}`}>
                    {task.title}
                  </h3>
                  <p className="text-sm text-gray-500">{task.dueDate}</p>
                </div>
                <Button size="sm" variant="outline">Modifier</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Tasks;
