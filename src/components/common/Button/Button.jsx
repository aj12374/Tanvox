import { useRef } from 'react';
import { useMotion } from '../../../app/providers/MotionProvider';
import { useMagnetic } from '../../../hooks/useMagnetic';
import './Button.css';

export function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  magnetic = true,
  arrow = false,
  to,
  href,
  type = 'button',
  className = '',
  onClick,
  ...rest
}) {
  const ref = useRef(null);
  const { navigateWithCurtain } = useMotion();
  useMagnetic(ref, magnetic);

  const classes = [
    'tanvox-common-button-btn',
    variant === 'ghost' ? 'tanvox-common-button-btn-ghost' : 'tanvox-common-button-btn-primary',
    size === 'sm' ? 'tanvox-common-button-btn-sm' : '',
    block ? 'tanvox-common-button-btn-block' : '',
    magnetic ? 'tanvox-common-button-magnetic' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRightIcon />}
    </>
  );

  if (to) {
    const handleClick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      onClick?.(e);
      navigateWithCurtain(to);
    };

    return (
      <a ref={ref} href={to} className={classes} onClick={handleClick} {...rest}>
        {content}
      </a>
    );
  }

  if (href) {
    return (
      <a ref={ref} href={href} className={classes} onClick={onClick} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button ref={ref} type={type} className={classes} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}
