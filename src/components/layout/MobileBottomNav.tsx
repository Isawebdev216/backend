import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Smartphone, Zap, BarChart3, Code, Settings } from 'lucide-react';

const menuItems = [
  { icon: LayoutDashboard, path: '/dashboard' },
  { icon: Smartphone, path: '/devices' },
  { icon: Zap, path: '/automation' },
  { icon: BarChart3, path: '/analytics' },
  { icon: Code, path: '/api' },
  { icon: Settings, path: '/settings' },
];

export const MobileBottomNav = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-primary border-t border-accent/20 z-30 lg:hidden">
      <div className="flex items-center justify-around py-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center py-2 px-4 ${
                isActive ? 'text-accent' : 'text-gray-400'
              }`}
            >
              <Icon className="w-6 h-6" />
              {isActive && <div className="w-1 h-1 bg-accent rounded-full mt-1" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
