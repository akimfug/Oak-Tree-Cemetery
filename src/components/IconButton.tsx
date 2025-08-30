import React from 'react';

interface IconButtonProps {
  icon: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'filled' | 'outline' | 'flattened';
  state?: 'regular' | 'hovered' | 'click';
  active?: boolean;
}

export const IconButton: React.FC<IconButtonProps> = ({
  icon,
  onClick,
  className = '',
  variant = 'filled',
  state = 'regular',
  active = false
}) => {
  const getVariantClasses = () => {
    if (active) {
      return 'bg-[#3B3B3B] text-white';
    }

    switch (variant) {
      case 'filled':
        switch (state) {
          case 'regular':
            return 'bg-[#5A5A5A] text-white hover:bg-[#666666]';
          case 'hovered':
            return 'bg-[#666666] text-white';
          case 'click':
            return 'bg-[#4A4A4A] text-white';
          default:
            return 'bg-[#5A5A5A] text-white';
        }
      case 'outline':
        return 'border border-gray-300 text-gray-700 bg-white hover:bg-gray-50';
      case 'flattened':
        return 'text-gray-700 bg-transparent hover:bg-gray-100';
      default:
        return 'bg-[#5A5A5A] text-white';
    }
  };

  return (
    <button
      onClick={onClick}
      className={`
        w-10 h-10 rounded-lg transition-colors duration-200
        flex items-center justify-center
        ${getVariantClasses()}
        ${className}
      `}
    >
      {icon}
    </button>
  );
};
