import { ChevronDown, Bell } from 'lucide-react';
import { SchoolIdentity } from './SchoolIdentity';
import { useActiveStudent } from '../contexts/ActiveStudentContext';

interface HeaderProps {
  onSwitchStudentClick: () => void;
  onNotificationsClick: () => void;
}

export function Header({ onSwitchStudentClick, onNotificationsClick }: HeaderProps) {
  const { activeStudent } = useActiveStudent();

  return (
    <header className="sticky top-0 z-50 bg-slate-50/80 backdrop-blur-md px-4 py-4 flex items-center justify-between gap-3">
      {/* Left: the active child's school, the brand parents actually know */}
      <div className="min-w-0 flex-1">
        <SchoolIdentity school={activeStudent.school} />
      </div>

      {/* Center: Student Selector */}
      <button 
        onClick={onSwitchStudentClick}
        aria-label={`Changer d'élève, actuellement ${activeStudent.name}`}
        className="flex shrink-0 items-center gap-2 bg-white border border-slate-200 shadow-sm rounded-full px-3 py-1.5 text-sm font-bold text-payskool-navy hover:bg-slate-50 transition-colors active:scale-95"
      >
        <span className="truncate max-w-[120px]">
          {activeStudent.name}
        </span>
        <ChevronDown className="w-4 h-4 text-slate-400" />
      </button>

      {/* Right: Notifications */}
      <button 
        onClick={onNotificationsClick}
        aria-label="Notifications"
        className="relative shrink-0 p-2 text-payskool-navy hover:bg-slate-200/50 rounded-full transition-colors active:scale-95"
      >
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-payskool-amber-solid rounded-full border-2 border-slate-50"></span>
      </button>
    </header>
  );
}
