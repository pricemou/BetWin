import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/Card';
import Button from '@/components/Button';
import { BarChartComponent, PieChartComponent, ProjectProgressCard } from '@/components/Chart';
import { ArrowUpRight, Plus, Video, Clock } from 'lucide-react';

const Dashboard = () => {
  const projectAnalyticsData = [
    { name: 'S', value: 5 },
    { name: 'M', value: 45 },
    { name: 'T', value: 74 },
    { name: 'W', value: 60 },
    { name: 'T', value: 20 },
    { name: 'F', value: 10 },
    { name: 'S', value: 60 },
  ];

  const projectProgressData = [
    { name: 'Completed', value: 100 },
    { name: 'Remaining', value: 100 },
  ];

  const projects = [
    { name: 'Develop API Endpoints', dueDate: 'Nov 26, 2024', icon: '' },
    { name: 'Onboarding Flow', dueDate: 'Nov 28, 2024', icon: '' },
    { name: 'Build Dashboard', dueDate: 'Nov 30, 2024', icon: '' },
    { name: 'Optimize Page Load', dueDate: 'Dec 5, 2024', icon: '' },
    { name: 'Cross-Browser Testing', dueDate: 'Dec 6, 2024', icon: '' },
  ];

  const teamMembers = [
    { name: 'Alexandra Deff', role: 'Working on Github Project Repository', status: 'Completed', avatar: 'A' },
    { name: 'Edwin Adenike', role: 'Frontend Development', status: 'In Progress', avatar: 'E' },
  ];

  
  const projectProgressPercent = projectProgressData[0].value;


  return (
    <div className='p-6 space-y-6'>
      <div className='flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold text-gray-900'>Tableau de bord</h1>
          <p className='text-gray-600 mt-1'>Planifiez, priorisez et accomplissez vos tâches en toute simplicité.</p>
        </div>
        <div className='flex space-x-3'>
          <Button className="btn-primary">
            <Plus className='w-4 h-4 mr-2' />
            Ajouter un projet
          </Button>
          <Button variant='outline' className="btn-secondary">Importer des données</Button>
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        <Card className='bg-green-600 text-white'>
          <CardContent className='p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm'>Total des paris</p>
                <p className='text-3xl text-gray-200 font-bold'>40</p>
                <p className='text-gray-500 text-sm'>5 de plus que le mois dernier</p>
              </div>
              <ArrowUpRight className='w-8 h-8 text-green-600' />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className='p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm'>Paris gagnés</p>
                <p className='text-3xl font-bold'>10</p>
                <p className='text-gray-500 text-sm'>6 de plus que le mois dernier</p>
              </div>
              <ArrowUpRight className='w-8 h-8 text-green-600' />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className='p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm'>Paris en cours</p>
                <p className='text-3xl font-bold'>12</p>
                <p className='text-gray-500 text-sm'>2 de plus que le mois dernier</p>
              </div>
              <ArrowUpRight className='w-8 h-8 text-green-600' />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className='p-6'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-gray-600 text-sm'>Paris perdus</p>
                <p className='text-3xl font-bold'>2</p>
                <p className='text-gray-500 text-sm'>En analyse</p>
              </div>
              <ArrowUpRight className='w-8 h-8 text-green-600' />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        <Card>
          <CardHeader>
            <CardTitle>Analytique des paris</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChartComponent data={projectAnalyticsData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Matchs à venir</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              <div>
                <p className='font-medium text-gray-900 '>PSG vs OM</p>
                <p className='text-gray-600'>Heure : 20h00</p>
              </div>
              <Button className='w-full btn-primary'>
                <Video className='w-4 h-4 mr-2' />
                Parier maintenant
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className='flex items-center justify-between'>
              <CardTitle>Projet</CardTitle>
              <Button size='sm' variant='outline' className="btn-secondary">
                <Plus className='w-4 h-4 mr-1' />
                Nouveau
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className='space-y-3'>
              {projects.map((project, index) => (
                <div key={index} className='flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg'>
                  <span className='text-2xl'>{project.icon}</span>
                  <div className='flex-1'>
                    <p className='font-medium text-gray-900'>{project.name}</p>
                    <p className='text-sm text-gray-500'>Date d'échéance : {project.dueDate}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        <Card>
          <CardHeader>
            <div className='flex items-center justify-between'>
              <CardTitle>Collaboration d'équipe</CardTitle>
              <Button size='sm' variant='outline' className="btn-secondary">
                <Plus className='w-4 h-4 mr-1' />
                Ajouter un membre
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              {teamMembers.map((member, index) => (
                <div key={index} className='flex items-center space-x-3'>
                  <div className='w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center'>
                    <span className='text-sm font-medium text-gray-700'>{member.avatar}</span>
                  </div>
                  <div className='flex-1'>
                    <p className='font-medium text-gray-900'>{member.name}</p>
                    <p className='text-sm text-gray-600'>{member.role}</p>
                  </div>
                  <span className="px-2 py-1 text-xs rounded-full">
                    {member.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Progression des paris</CardTitle>
          </CardHeader>
          <CardContent>
            <ProjectProgressCard data={projectProgressData} />
          </CardContent>
        </Card>

      

        <Card>
          <CardHeader>
            <CardTitle>Suivi du solde</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='space-y-4'>
              <div className='text-center'>
                <div className='text-3xl font-bold text-gray-900'>€1,250</div>
                <p className='text-gray-600'>Mise totale du jour</p>
              </div>
              <div className='flex space-x-2'>
                <Button className='flex-1 btn-primary'>
                  <Clock className='w-4 h-4 mr-2' />
                  Nouveau pari
                </Button>
                <Button variant='outline' className='flex-1 btn-secondary'>Historique</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
