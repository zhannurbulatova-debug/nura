import React from 'react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { WifiOff } from 'lucide-react';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed top-14 right-3 z-40 flex items-center gap-1.5 rounded-xl bg-amber-900/95 text-amber-50 px-3 py-1.5 text-xs font-bold shadow-md border border-amber-700">
      <WifiOff className="w-3.5 h-3.5 text-amber-300 shrink-0" />
      <span>Офлайн-режим · Прогресс сохраняется</span>
    </div>
  );
};
