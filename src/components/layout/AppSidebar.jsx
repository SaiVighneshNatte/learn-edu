import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard, BookOpen, Users, Settings, LogOut, Bell,
  GraduationCap, FileText, ClipboardCheck, BarChart3
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const AppSidebar = () => {
  const { user, logout, unreadCount } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const roleNavItems = {
    admin: [
      { to: '/dashboard', icon: <LayoutDashboard className="h-4 w-4" />, label: 'Dashboard' },
      { to: '/users', icon: <Users className="h-4 w-4" />, label: 'Manage Users' },
      { to: '/admin-courses', icon: <BookOpen className="h-4 w-4" />, label: 'Courses' },
      { to: '/approvals', icon: <ClipboardCheck className="h-4 w-4" />, label: 'Approvals' },
      { to: '/analytics', icon: <BarChart3 className="h-4 w-4" />, label: 'Analytics' },
      { to: '/settings', icon: <Settings className="h-4 w-4" />, label: 'Settings' },
    ],
    instructor: [
      { to: '/dashboard', icon: <LayoutDashboard className="h-4 w-4" />, label: 'Dashboard' },
      { to: '/my-courses', icon: <BookOpen className="h-4 w-4" />, label: 'My Courses' },
      { to: '/submissions', icon: <FileText className="h-4 w-4" />, label: 'Submissions' },
      { to: '/announcements', icon: <Bell className="h-4 w-4" />, label: 'Announcements' },
      { to: '/analytics', icon: <BarChart3 className="h-4 w-4" />, label: 'Performance' },
    ],
    student: [
      { to: '/dashboard', icon: <LayoutDashboard className="h-4 w-4" />, label: 'Dashboard' },
      { to: '/courses', icon: <BookOpen className="h-4 w-4" />, label: 'Browse Courses' },
      { to: '/my-learning', icon: <GraduationCap className="h-4 w-4" />, label: 'My Learning' },
      { to: '/assignments', icon: <ClipboardCheck className="h-4 w-4" />, label: 'Assignments' },
      { to: '/grades', icon: <BarChart3 className="h-4 w-4" />, label: 'Grades' },
    ],
    content_creator: [
      { to: '/dashboard', icon: <LayoutDashboard className="h-4 w-4" />, label: 'Dashboard' },
      { to: '/content', icon: <FileText className="h-4 w-4" />, label: 'Content Library' },
      { to: '/courses', icon: <BookOpen className="h-4 w-4" />, label: 'Courses' },
    ],
  };

  const navItems = roleNavItems[user.role] || [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 border-r bg-sidebar text-sidebar-foreground flex flex-col h-screen">

      <div className="p-4 border-b font-bold text-lg">
        LEARNEDU
      </div>

      <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-primary'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent'
              )
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      <NavLink
        to="/notifications"
        className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium"
      >
        <Bell className="h-4 w-4" />
        Notifications
        {unreadCount > 0 && (
          <span className="ml-auto bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
            {unreadCount}
          </span>
        )}
      </NavLink>

      <div className="p-4 border-t">
        <div className="mb-2 text-sm font-medium">{user.name}</div>
        <Button variant="ghost" onClick={handleLogout} className="w-full justify-start">
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </div>

    </aside>
  );
};

export default AppSidebar;