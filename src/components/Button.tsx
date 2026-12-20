import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'small' | 'white' | 'outlineRed';

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

interface LinkButtonProps extends BaseProps {
  to: string;
  onClick?: () => void;
}

interface NativeButtonProps
  extends BaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  to?: undefined;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'inline-flex items-center justify-center gap-2 rounded-full bg-[#E4002B] text-white font-display font-semibold text-[15px] px-7 py-3.5 min-h-[48px] transition-all duration-200 hover:bg-[#B30022] hover:-translate-y-0.5 shadow-[0_8px_20px_rgba(228,0,43,0.22)] whitespace-nowrap',
  secondary:
    'inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#111111] border-[1.5px] border-[#111111] font-display font-semibold text-[15px] px-7 py-3.5 min-h-[48px] transition-all duration-200 hover:bg-[#111111] hover:text-white hover:-translate-y-0.5 whitespace-nowrap',
  small:
    'inline-flex items-center justify-center gap-1.5 rounded-full bg-[#E4002B] text-white font-display font-semibold text-[14px] px-5 py-2.5 min-h-[42px] transition-all duration-200 hover:bg-[#B30022] hover:-translate-y-0.5 whitespace-nowrap',
  white:
    'inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#E4002B] font-display font-semibold text-[15px] px-7 py-3.5 min-h-[48px] transition-all duration-200 hover:bg-[#FDECEE] hover:-translate-y-0.5 shadow-[0_8px_20px_rgba(0,0,0,0.12)] whitespace-nowrap',
  outlineRed:
    'inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#E4002B] border-[1.5px] border-[#E4002B] font-display font-semibold text-[14px] px-5 py-2.5 min-h-[42px] transition-all duration-200 hover:bg-[#E4002B] hover:text-white whitespace-nowrap',
};

export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = 'primary', className = '', children } = props;
  const combined = `${variantClasses[variant]} ${className}`;

  if (typeof props.to === 'string') {
    return (
      <Link to={props.to} onClick={props.onClick} className={combined}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children: _ch, to: _t, ...rest } = props as NativeButtonProps;
  return (
    <button type={rest.type ?? 'button'} className={combined} {...rest}>
      {children}
    </button>
  );
}
