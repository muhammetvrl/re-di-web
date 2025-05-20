import { Button as PrimeButton } from 'primereact/button';
import React from 'react';

export type ButtonProps = {
  label: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  iconPos?: 'left' | 'right';
  className?: string;
  loading?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
};

const variantClasses: Record<string, string> = {
  primary:
    'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-blue rounded-button',
  secondary:
    'bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20 rounded-button',
  outline:
    'bg-transparent border border-primary-500 text-primary-700 hover:bg-primary-50 rounded-button',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = 'primary',
  size = 'md',
  icon,
  iconPos = 'left',
  className = '',
  loading = false,
  onClick,
  type = 'button',
  disabled = false,
}) => {
  return (
    <PrimeButton
      label={label}
      icon={icon}
      iconPos={iconPos}
      className={[
        variantClasses[variant],
        sizeClasses[size],
        'font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap',
        className,
      ].join(' ')}
      loading={loading}
      onClick={onClick}
      type={type}
      disabled={disabled}
    />
  );
};

export default Button;
