import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'filled' | 'outline' | 'flattened';
  state?: 'regular' | 'hovered' | 'click';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  onClick?: () => void;
  className?: string;
  active?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'filled',
  state = 'regular',
  icon,
  iconPosition = 'left',
  onClick,
  className = '',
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
        switch (state) {
          case 'regular':
            return 'border border-gray-300 text-gray-700 bg-white hover:bg-gray-50';
          case 'hovered':
            return 'border border-blue-500 text-blue-600 bg-blue-50';
          case 'click':
            return 'border border-blue-600 text-blue-700 bg-blue-100';
          default:
            return 'border border-gray-300 text-gray-700 bg-white';
        }
      case 'flattened':
        switch (state) {
          case 'regular':
            return 'text-gray-700 bg-transparent hover:bg-gray-100';
          case 'hovered':
            return 'text-blue-600 bg-blue-50';
          case 'click':
            return 'text-blue-700 bg-blue-100';
          default:
            return 'text-gray-700 bg-transparent';
        }
      default:
        return 'bg-[#5A5A5A] text-white';
    }
  };

  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-2 rounded-lg font-medium text-sm transition-colors duration-200
        flex items-center gap-2 justify-center
        ${getVariantClasses()}
        ${className}
      `}
    >
      {icon && iconPosition === 'left' && icon}
      {children}
      {icon && iconPosition === 'right' && icon}
    </button>
  );
};
