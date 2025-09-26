import React from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  Trophy,
  Calendar, 
  BarChart3, 
  Wallet,
  Settings, 
  HelpCircle, 
  LogOut,
  Zap,
  Star,
  Gift,
  Users,
  Heart,
  MessageCircle,
  Shield
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Accueil', active: true, href: '/' },
    { icon: Trophy, label: 'Matchs', badge: 'Live', href: '/matches' },
    { icon: BarChart3, label: 'Mes Paris', href: '/my-bets' },
    { icon: BarChart3, label: 'Statistiques', href: '/analytics' },
    { icon: Calendar, label: 'Calendrier', href: '/calendar' },
    { icon: Wallet, label: 'Portefeuille', href: '/wallet' },
  ];

  const additionalItems = [
    { icon: Zap, label: 'Paris en direct', badge: '🔥' },
    { icon: Star, label: 'Top matchs', badge: '⭐' },
    { icon: Gift, label: 'Bonus & Récompenses', badge: '🎁' },
    { icon: Users, label: 'Communauté' },
    { icon: Heart, label: 'Favoris' },
  ];

  const generalItems = [
    { icon: MessageCircle, label: 'Support / Aide' },
    { icon: Settings, label: 'Paramètres' },
    { icon: Shield, label: 'Sécurité' },
    { icon: LogOut, label: 'Déconnexion' },
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col overflow-hidden">
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">D</span>
          </div>
          <span className="text-xl font-bold text-gray-900">BetWin</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="px-6 py-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">MENU PRINCIPAL</h3>
          <nav className="space-y-2">
            {menuItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  item.active 
                    ? 'sidebar-active' 
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-auto bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>

        <div className="px-6 py-4">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">FONCTIONNALITÉS</h3>
          <nav className="space-y-2">
            {additionalItems.map((item, index) => (
              <a
                key={index}
                href="#"
                className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ml-auto bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full font-semibold">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="px-6 py-4 mt-auto">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">GÉNÉRAL</h3>
        <nav className="space-y-2">
          {generalItems.map((item, index) => (
            <a
              key={index}
              href="#"
              className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </div>

      {/* Carte Application Mobile */}
      <div className="px-6 pb-4">
        <div className="bg-green-600 rounded-lg p-4 text-white">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-8 h-8 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <span className="text-sm">📱</span>
            </div>
            <div>
              <h4 className="font-semibold text-sm">App mobile BetWin</h4>
              <p className="text-green-100 text-xs">Pariez en direct, partout</p>
            </div>
          </div>
          <button className="w-full bg-white text-green-600 text-sm font-medium py-2 px-3 rounded-lg hover:bg-green-50 transition-colors">
            Télécharger
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;