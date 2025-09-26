"use client";

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/Card';
import Button from '@/components/Button';
import { 
  Search, 
  Filter, 
  Calendar, 
  Star, 
  TrendingUp, 
  Clock, 
  ChevronDown,
  ChevronRight,
  Play,
  BarChart3,
  Heart,
  Zap,
  Trophy,
  Users,
  Target
} from 'lucide-react';

const Matches = () => {
  const [selectedSport, setSelectedSport] = useState('Football');
  const [selectedDate, setSelectedDate] = useState('Aujourd\'hui');
  const [searchQuery, setSearchQuery] = useState('');

  // Données des matchs
  const featuredMatch = {
    homeTeam: { name: 'Paris Saint-Germain', logo: 'PSG', odds: 1.85 },
    awayTeam: { name: 'Olympique de Marseille', logo: 'OM', odds: 4.20 },
    draw: 3.40,
    competition: 'Ligue 1',
    time: '21:00',
    date: 'Aujourd\'hui'
  };

  const upcomingMatches = [
    {
      id: 1,
      time: '15:00',
      homeTeam: { name: 'Chelsea FC', logo: 'CFC', odds: 2.95 },
      awayTeam: { name: 'Manchester United', logo: 'MUN', odds: 2.40 },
      draw: 3.35,
      competition: 'Premier League',
      stats: true,
      favorite: true
    },
    {
      id: 2,
      time: '16:00',
      homeTeam: { name: 'Wolverhampton', logo: 'WOL', odds: 2.33 },
      awayTeam: { name: 'Southampton', logo: 'SOU', odds: 3.40 },
      draw: 3.30,
      competition: 'Premier League',
      stats: true,
      favorite: false
    },
    {
      id: 3,
      time: '16:00',
      homeTeam: { name: 'Newcastle United', logo: 'NEW', odds: 3.90 },
      awayTeam: { name: 'Everton', logo: 'EVE', odds: 2.04 },
      draw: 3.55,
      competition: 'Premier League',
      stats: true,
      favorite: true
    },
    {
      id: 4,
      time: '19:00',
      homeTeam: { name: 'Watford', logo: 'WAT', odds: 2.90 },
      awayTeam: { name: 'Norwich City', logo: 'NOR', odds: 2.45 },
      draw: 3.60,
      competition: 'Premier League',
      stats: true,
      favorite: false
    },
    {
        id: 5,
        time: '19:00',
        homeTeam: { name: 'Watford', logo: 'WAT', odds: 2.90 },
        awayTeam: { name: 'Norwich City', logo: 'NOR', odds: 2.45 },
        draw: 3.60,
        competition: 'Premier League',
        stats: true,
        favorite: false
    },
    {
      id: 6,
      time: '19:00',
      homeTeam: { name: 'Watford', logo: 'WAT', odds: 2.90 },
      awayTeam: { name: 'Norwich City', logo: 'NOR', odds: 2.45 },
      draw: 3.60,
      competition: 'Premier League',
      stats: true,
      favorite: false
    },
    {
      id: 7,
      time: '19:00',
      homeTeam: { name: 'Watford', logo: 'WAT', odds: 2.90 },
      awayTeam: { name: 'Norwich City', logo: 'NOR', odds: 2.45 },
      draw: 3.60,
      competition: 'Premier League',
      stats: true,
      favorite: false
    },


  ];

  const liveMatches = [
    {
      id: 1,
      homeTeam: 'Manchester City',
      awayTeam: 'Chelsea',
      score: '3:2',
      minute: '69\'',
      homeOdds: 2.40,
      drawOdds: 3.35,
      awayOdds: 2.95
    },
    {
      id: 2,
      homeTeam: 'Real Madrid',
      awayTeam: 'Barcelona',
      score: '1:1',
      minute: '45\'',
      homeOdds: 1.95,
      drawOdds: 3.20,
      awayOdds: 3.80
    }
  ];

  const topMatches = [
    {
      id: 1,
      homeTeam: 'Liverpool',
      awayTeam: 'Arsenal',
      competition: 'Premier League',
      time: '13:00',
      boostedOdds: '+163',
      homeOdds: 1.80,
      drawOdds: 3.55,
      awayOdds: 5.10
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Barre latérale gauche */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
              
              {/* Favoris */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Favoris</h3>
                <div className="space-y-2">
                  {['Ligue des Champions', 'Premier League', 'La Liga', 'Serie A', 'Bundesliga'].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <span className="text-sm text-gray-700">{item}</span>
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Sports */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Sports</h3>
                <div className="space-y-2">
                  {['Football', 'Basketball', 'Tennis', 'E-Sports', 'Rugby', 'Volleyball'].map((sport, index) => (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <span className="text-sm text-gray-700">{sport}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Pays */}
              <div>
                <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">Pays</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                    <span className="text-sm text-gray-700">France</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="ml-4 space-y-1">
                    <div className="text-xs text-gray-500 p-1">Ligue 1</div>
                    <div className="text-xs text-gray-500 p-1">Ligue 2</div>
                  </div>
                  
                  <div className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                    <span className="text-sm text-gray-700">Angleterre</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="ml-4 space-y-1">
                    <div className="text-xs text-gray-500 p-1">Premier League</div>
                    <div className="text-xs text-gray-500 p-1">Championship</div>
                  </div>
                  
                  {['Brésil', 'Espagne', 'Allemagne', 'Italie'].map((country, index) => (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <span className="text-sm text-gray-700">{country}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Zone centrale de contenu */}
          <div className="lg:col-span-2">
            <div className="space-y-6">
              
              {/* Barre de filtres */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex flex-col sm:flex-row gap-4 text-gray-500">
                  <div className="flex-1">
                    <select 
                      value={selectedSport}
                      onChange={(e) => setSelectedSport(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="Football">Football</option>
                      <option value="Basketball">Basketball</option>
                      <option value="Tennis">Tennis</option>
                      <option value="E-Sports">E-Sports</option>
                    </select>
                  </div>
                  
                  <div className="flex-1 text-gray-500">
                    <select 
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option value="Aujourd'hui">Aujourd'hui</option>
                      <option value="Demain">Demain</option>
                      <option value="Cette semaine">Cette semaine</option>
                    </select>
                  </div>
                  
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Rechercher un match..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Carte de match en vedette */}
              <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-5 h-5" />
                    <span className="text-sm font-medium">{featuredMatch.competition}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{featuredMatch.time}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2">
                      <span className="text-green-600 font-bold text-lg">{featuredMatch.homeTeam.logo}</span>
                    </div>
                    <h3 className="font-semibold">{featuredMatch.homeTeam.name}</h3>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-2">VS</div>
                    <div className="text-sm opacity-75">{featuredMatch.date}</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-2">
                      <span className="text-green-600 font-bold text-lg">{featuredMatch.awayTeam.logo}</span>
                    </div>
                    <h3 className="font-semibold">{featuredMatch.awayTeam.name}</h3>
                  </div>
                </div>
                
                <div className="flex space-x-3 mb-4">
                  <button className="flex-1 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-3 text-center transition-colors">
                    <div className="text-sm opacity-75">Domicile</div>
                    <div className="font-bold text-lg">{featuredMatch.homeTeam.odds}</div>
                  </button>
                  <button className="flex-1 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-3 text-center transition-colors">
                    <div className="text-sm opacity-75">Nul</div>
                    <div className="font-bold text-lg">{featuredMatch.draw}</div>
                  </button>
                  <button className="flex-1 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-3 text-center transition-colors">
                    <div className="text-sm opacity-75">Extérieur</div>
                    <div className="font-bold text-lg">{featuredMatch.awayTeam.odds}</div>
                  </button>
                </div>
                
                <button className="w-full bg-white text-green-600 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors">
                  Parier maintenant
                </button>
              </div>

              {/* Tableau des prochains matchs */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200">
                <div className="p-6 border-b border-gray-200">
                  <h2 className="text-lg font-semibold text-gray-900">Matchs à venir - Premier League</h2>
                </div>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Heure</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Équipes</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cotes</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Stats</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Favori</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {upcomingMatches.map((match) => (
                        <tr key={match.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {match.time}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-3">
                              <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                                  <span className="text-xs font-bold text-gray-600">{match.homeTeam.logo}</span>
                                </div>
                                <span className="text-sm font-medium text-gray-900">{match.homeTeam.name}</span>
                              </div>
                              <span className="text-gray-400">vs</span>
                              <div className="flex items-center space-x-2">
                                <span className="text-sm font-medium text-gray-900">{match.awayTeam.name}</span>
                                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                                  <span className="text-xs font-bold text-gray-600">{match.awayTeam.logo}</span>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex space-x-2">
                              <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium transition-colors">
                                {match.homeTeam.odds}
                              </button>
                              <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium transition-colors">
                                {match.draw}
                              </button>
                              <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium transition-colors">
                                {match.awayTeam.odds}
                              </button>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center">
                            <button className="p-2 text-gray-400 hover:text-gray-600">
                              <BarChart3 className="w-4 h-4" />
                            </button>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center">
                            <button className="p-2 text-gray-400 hover:text-yellow-500">
                              <Star className={`w-4 h-4 ${match.favorite ? 'text-yellow-400 fill-current' : ''}`} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Barre latérale droite */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              
              {/* Matchs en direct */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Play className="w-5 h-5 text-red-500" />
                  <h3 className="text-lg font-semibold text-gray-900">Matchs en direct</h3>
                </div>
                
                <div className="space-y-4">
                  {liveMatches.map((match) => (
                    <div key={match.id} className="p-4 bg-red-50 rounded-lg border border-red-200">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                          <span className="text-sm font-medium text-red-600">LIVE {match.minute}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-center">
                          <div className="text-sm font-medium text-gray-900">{match.homeTeam}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-gray-900">{match.score}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-medium text-gray-900">{match.awayTeam}</div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <button className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs font-medium transition-colors">
                          {match.homeOdds}
                        </button>
                        <button className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs font-medium transition-colors">
                          {match.drawOdds}
                        </button>
                        <button className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs font-medium transition-colors">
                          {match.awayOdds}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Matchs */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Zap className="w-5 h-5 text-orange-500" />
                  <h3 className="text-lg font-semibold text-gray-900">Top Matchs</h3>
                </div>
                
                <div className="space-y-4">
                  {topMatches.map((match) => (
                    <div key={match.id} className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-orange-600">{match.competition}</span>
                        <span className="text-sm font-bold text-orange-600">{match.boostedOdds}</span>
                      </div>
                      
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-center">
                          <div className="text-sm font-medium text-gray-900">{match.homeTeam}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm text-gray-500">{match.time}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-sm font-medium text-gray-900">{match.awayTeam}</div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <button className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs font-medium transition-colors">
                          {match.homeOdds}
                        </button>
                        <button className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs font-medium transition-colors">
                          {match.drawOdds}
                        </button>
                        <button className="flex-1 bg-white hover:bg-gray-50 border border-gray-200 rounded px-2 py-1 text-xs font-medium transition-colors">
                          {match.awayOdds}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Matches;
