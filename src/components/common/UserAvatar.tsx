import React from 'react';

interface UserAvatarProps {
  name: string;
  role?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function extractInitial(name: string): string {
  if (!name) return 'U';
  // Remove titles & honorifics like Mr., Dr., Mrs., Ms., Sri etc.
  const cleaned = name
    .replace(/^(Mr\.|Dr\.|Mrs\.|Ms\.|Shri|Sri|Er\.)\s*/i, '')
    .trim();
  
  // Handle initials like V.Sasidharan -> S or V
  if (cleaned.startsWith('V.') || cleaned.startsWith('S.')) {
    const afterDot = cleaned.slice(2).trim();
    if (afterDot.length > 0) {
      return afterDot.charAt(0).toUpperCase();
    }
  }

  const char = cleaned.charAt(0).toUpperCase();
  return char || name.charAt(0).toUpperCase() || 'U';
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  name,
  role,
  size = 'md',
  className = '',
}) => {
  const initial = extractInitial(name);

  // Pick harmonious agri-palette background based on role or initial
  const getGradient = () => {
    switch (role) {
      case 'admin':
        return 'bg-gradient-to-tr from-forest-950 via-forest-800 to-leaf-dark text-harvest ring-forest-700/60 shadow-md';
      case 'seller':
        return 'bg-gradient-to-tr from-forest-900 via-forest-700 to-leaf text-white ring-leaf/40 shadow-sm';
      case 'shopkeeper':
        return 'bg-gradient-to-tr from-soil-dark via-soil to-harvest text-white ring-harvest/40 shadow-sm';
      case 'customer':
      default:
        return 'bg-gradient-to-tr from-forest via-leaf to-emerald-400 text-white ring-forest/30 shadow-sm';
    }
  };

  const sizeClasses = {
    xs: 'w-6 h-6 text-[10px] ring-1',
    sm: 'w-7 h-7 text-xs ring-1.5',
    md: 'w-10 h-10 text-sm ring-2 font-bold',
    lg: 'w-14 h-14 text-xl ring-2 font-extrabold',
    xl: 'w-20 h-20 text-3xl ring-4 font-black',
  };

  return (
    <div
      className={`inline-flex items-center justify-center rounded-full font-heading select-none shrink-0 ${getGradient()} ${sizeClasses[size]} ${className}`}
      title={name}
      aria-label={`Avatar for ${name}`}
    >
      <span>{initial}</span>
    </div>
  );
};
