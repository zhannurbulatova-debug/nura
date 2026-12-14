import React from 'react';
import { DecorId, ItemId } from '../types/farm';

export const ItemIcon: React.FC<{ id: ItemId; className?: string }> = ({
  id,
  className = 'w-7 h-7',
}) => {
  switch (id) {
    case 'carrot':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M21 10 C22 5, 27 4, 29 6 C26 9, 23 11, 21 11 Z" fill="#16a34a" />
          <path d="M19 10 C17 5, 20 2, 23 4 C22 7, 20 10, 19 10 Z" fill="#22c55e" />
          <path d="M12 29 C10 31, 8 30, 9 27 L16 12 C18 9, 23 11, 24 14 L12 29 Z" fill="#f97316" stroke="#c2410c" strokeWidth="1.5" />
          <path d="M15 18 L19 20 M13 22 L16 23" stroke="#fed7aa" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'wheat':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M18 31 L18 11" stroke="#b45309" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="14" cy="18" rx="3" ry="4.5" transform="rotate(-25 14 18)" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
          <ellipse cx="22" cy="18" rx="3" ry="4.5" transform="rotate(25 22 18)" fill="#fbbf24" stroke="#b45309" strokeWidth="1" />
          <ellipse cx="14" cy="12" rx="2.8" ry="4" transform="rotate(-20 14 12)" fill="#fbbf24" stroke="#b45309" strokeWidth="1" />
          <ellipse cx="22" cy="12" rx="2.8" ry="4" transform="rotate(20 22 12)" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
          <ellipse cx="18" cy="8" rx="2.5" ry="4" fill="#fcd34d" stroke="#b45309" strokeWidth="1" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M11 14 C11 9, 25 9, 25 14 C25 22, 20 29, 18 29 C16 29, 11 22, 11 14 Z" fill="#e11d48" stroke="#9f1239" strokeWidth="1.4" />
          <path d="M13 11 L18 7 L23 11 L20 12 L18 9 L16 12 Z" fill="#22c55e" stroke="#15803d" strokeWidth="1" />
          <circle cx="15" cy="17" r="1" fill="#fde047" />
          <circle cx="20" cy="16" r="1" fill="#fde047" />
          <circle cx="18" cy="21" r="1" fill="#fde047" />
          <circle cx="15" cy="23" r="0.9" fill="#fde047" />
        </svg>
      );
    case 'pumpkin':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M17 10 C17 6, 20 5, 22 7" fill="none" stroke="#15803d" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="13" cy="20" rx="6.5" ry="8.5" fill="#ea580c" stroke="#9a3412" strokeWidth="1.3" />
          <ellipse cx="23" cy="20" rx="6.5" ry="8.5" fill="#ea580c" stroke="#9a3412" strokeWidth="1.3" />
          <ellipse cx="18" cy="20" rx="5.5" ry="9" fill="#f97316" stroke="#9a3412" strokeWidth="1.3" />
        </svg>
      );
    case 'sunflower':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M18 32 L18 19" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="18" cy="14" r="9.5" fill="#facc15" stroke="#ca8a04" strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx="18" cy="14" r="7.5" fill="#fde047" />
          <circle cx="18" cy="14" r="4.5" fill="#78350f" />
        </svg>
      );
    case 'egg':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M18 6 C23 6, 27 14, 27 21 C27 26.5, 23 30, 18 30 C13 30, 9 26.5, 9 21 C9 14, 13 6, 18 6 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
          <ellipse cx="14.5" cy="14" rx="2" ry="3.5" transform="rotate(-18 14.5 14)" fill="#ffffff" opacity="0.8" />
        </svg>
      );
    case 'milk':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M13 8 L23 8 L24 13 L25 28 C25 29.5, 24 30, 22 30 L14 30 C12 30, 11 29.5, 11 28 L12 13 Z" fill="#f8fafc" stroke="#0284c7" strokeWidth="1.5" />
          <rect x="13" y="6" width="10" height="3" rx="1" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.2" />
          <rect x="12" y="17" width="12" height="7" fill="#bae6fd" />
        </svg>
      );
    case 'bread':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M7 22 C7 14, 12 11, 18 11 C24 11, 29 14, 29 22 C29 25, 27 27, 24 27 L12 27 C9 27, 7 25, 7 22 Z" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
          <path d="M12 15 L15 19 M18 14 L20 19 M23 15 L25 19" stroke="#fef3c7" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'strawberry_jam':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <rect x="10" y="12" width="16" height="17" rx="3" fill="#e11d48" stroke="#881337" strokeWidth="1.5" />
          <rect x="11" y="8" width="14" height="4.5" rx="1.5" fill="#fde68a" stroke="#b45309" strokeWidth="1.2" />
          <rect x="12" y="16" width="12" height="8" rx="1" fill="#fff1f2" />
          <circle cx="18" cy="20" r="2.2" fill="#e11d48" />
        </svg>
      );
    case 'berry_pie':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <ellipse cx="18" cy="22" rx="12" ry="6.5" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
          <ellipse cx="18" cy="20" rx="10" ry="5" fill="#e11d48" />
          <path d="M11 19 L25 21 M13 17 L23 23 M23 17 L13 23" stroke="#fcd34d" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'pumpkin_pie':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <ellipse cx="18" cy="22" rx="12" ry="6.5" fill="#d97706" stroke="#92400e" strokeWidth="1.5" />
          <ellipse cx="18" cy="20" rx="10" ry="5" fill="#ea580c" />
          <circle cx="18" cy="19" r="3" fill="#fffbeb" />
        </svg>
      );
    case 'butter':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <ellipse cx="18" cy="24" rx="12" ry="5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.2" />
          <rect x="10" y="14" width="16" height="9" rx="2" fill="#fde047" stroke="#ca8a04" strokeWidth="1.4" />
        </svg>
      );
    case 'cheese':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <path d="M6 24 L18 11 L30 18 L30 26 L6 26 Z" fill="#facc15" stroke="#b45309" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="15" cy="22" r="2" fill="#b45309" opacity="0.45" />
          <circle cx="23" cy="21" r="1.7" fill="#b45309" opacity="0.45" />
          <circle cx="19" cy="17" r="1.4" fill="#b45309" opacity="0.45" />
        </svg>
      );
    case 'milk_cake':
      return (
        <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
          <rect x="9" y="16" width="18" height="11" rx="2" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
          <path d="M9 17 C12 20, 15 16, 18 19 C21 16, 24 20, 27 17 L27 14 C27 13, 25 12, 18 12 C11 12, 9 13, 9 14 Z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
          <circle cx="18" cy="11" r="2.6" fill="#e11d48" />
        </svg>
      );
  }
};

export const DecorIcon: React.FC<{ id: DecorId; className?: string }> = ({
  id,
  className = 'w-8 h-8',
}) => {
  switch (id) {
    case 'flowerbed':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <rect x="5" y="23" width="30" height="10" rx="2" fill="#92400e" stroke="#451a03" strokeWidth="1.4" />
          <circle cx="12" cy="19" r="4" fill="#f43f5e" />
          <circle cx="12" cy="19" r="1.5" fill="#fde047" />
          <circle cx="20" cy="17" r="4.5" fill="#fbbf24" />
          <circle cx="20" cy="17" r="1.6" fill="#78350f" />
          <circle cx="28" cy="19" r="4" fill="#a855f7" />
          <circle cx="28" cy="19" r="1.5" fill="#fde047" />
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <rect x="18" y="18" width="4" height="16" fill="#475569" />
          <rect x="14" y="32" width="12" height="3" rx="1" fill="#334155" />
          <polygon points="13,12 27,12 24,18 16,18" fill="#fef08a" stroke="#475569" strokeWidth="1.5" />
          <polygon points="11,12 20,6 29,12" fill="#334155" />
        </svg>
      );
    case 'bench':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <rect x="7" y="13" width="26" height="7" rx="1.5" fill="#b45309" stroke="#78350f" strokeWidth="1.2" />
          <rect x="6" y="21" width="28" height="4" rx="1" fill="#d97706" stroke="#78350f" strokeWidth="1.2" />
          <rect x="9" y="25" width="3" height="8" fill="#78350f" />
          <rect x="28" y="25" width="3" height="8" fill="#78350f" />
        </svg>
      );
    case 'well':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <ellipse cx="20" cy="28" rx="11" ry="6" fill="#94a3b8" stroke="#475569" strokeWidth="1.4" />
          <ellipse cx="20" cy="26" rx="7" ry="3.2" fill="#38bdf8" />
          <rect x="11" y="13" width="2.5" height="14" fill="#78350f" />
          <rect x="26.5" y="13" width="2.5" height="14" fill="#78350f" />
          <polygon points="8,14 20,6 32,14" fill="#b45309" stroke="#78350f" strokeWidth="1.3" />
        </svg>
      );
    case 'scarecrow':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <line x1="20" y1="15" x2="20" y2="35" stroke="#78350f" strokeWidth="2.8" />
          <line x1="9" y1="21" x2="31" y2="21" stroke="#78350f" strokeWidth="2.5" />
          <rect x="15" y="18" width="10" height="10" rx="2" fill="#2563eb" />
          <circle cx="20" cy="13" r="4.5" fill="#fde68a" stroke="#b45309" strokeWidth="1.2" />
          <path d="M12 10 L28 10 L24 5 L16 5 Z" fill="#d97706" />
        </svg>
      );
    case 'apple_tree':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <rect x="17" y="22" width="6" height="13" rx="1.5" fill="#78350f" />
          <circle cx="20" cy="16" r="11" fill="#16a34a" stroke="#14532d" strokeWidth="1.3" />
          <circle cx="15" cy="14" r="2" fill="#ef4444" />
          <circle cx="24" cy="12" r="2" fill="#ef4444" />
          <circle cx="22" cy="19" r="2" fill="#ef4444" />
        </svg>
      );
    case 'spring_wreath':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M9 33 C9 12, 31 12, 31 33" fill="none" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="12" cy="19" r="3" fill="#f472b6" />
          <circle cx="20" cy="14" r="3.2" fill="#fef08a" />
          <circle cx="28" cy="19" r="3" fill="#f472b6" />
        </svg>
      );
    case 'pumpkin_arch':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <ellipse cx="14" cy="27" rx="6" ry="5.5" fill="#ea580c" stroke="#9a3412" strokeWidth="1.2" />
          <ellipse cx="26" cy="27" rx="6" ry="5.5" fill="#f97316" stroke="#9a3412" strokeWidth="1.2" />
          <ellipse cx="20" cy="21" rx="5.5" ry="5" fill="#fb923c" stroke="#9a3412" strokeWidth="1.2" />
        </svg>
      );
    case 'snowman':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="20" cy="27" r="7" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
          <circle cx="20" cy="17" r="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.4" />
          <path d="M15 21 L25 21" stroke="#e11d48" strokeWidth="3" strokeLinecap="round" />
          <polygon points="20,17 25,18 20,19" fill="#f97316" />
          <rect x="16" y="8" width="8" height="4.5" rx="1" fill="#334155" />
        </svg>
      );
  }
};
