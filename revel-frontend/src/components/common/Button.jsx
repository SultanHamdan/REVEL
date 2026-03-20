import React from 'react';

const Button = ({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  children,
  className = '',
  ...rest
}) => {
  const classes = [
    'btn',
    `btn-${variant}`,
    size !== 'md' && `btn-${size}`,
    fullWidth && 'btn-full',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      className={classes}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && (
        <span className="loading-spinner loading-spinner-sm" />
      )}
      {!loading && Icon && iconPosition === 'left' && (
        <Icon size={16} />
      )}
      {children}
      {!loading && Icon && iconPosition === 'right' && (
        <Icon size={16} />
      )}
    </button>
  );
};

export default Button;