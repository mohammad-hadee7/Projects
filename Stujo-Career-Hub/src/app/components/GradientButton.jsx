'use client';

import React from 'react';

const GradientButton = ({
  children,
  width = '100%',
  height = '50px',
  className = '',
  onClick,
  disabled = false,
  ...props
}) => {
  const handleKeyDown = (e) => {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

  return (
    <button
      onClick={() => {
        if (!disabled && onClick) onClick();
      }}
      onKeyDown={handleKeyDown}
      disabled={disabled}
      tabIndex={disabled ? -1 : 0}
      className={`gradient-btn-editorial ${className} ${disabled ? 'disabled' : ''}`}
      style={{
        width,
        height,
        ...props.style
      }}
      {...props}
    >
      <span className="gradient-btn-inner">
        {children}
      </span>

      <style jsx>{`
        .gradient-btn-editorial {
          position: relative;
          background: var(--text-primary);
          color: var(--bg-primary);
          border: 1px solid var(--text-primary);
          border-radius: 25px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .gradient-btn-editorial:hover:not(.disabled) {
          background: var(--accent-color);
          border-color: var(--accent-color);
          color: #fff;
          transform: translateY(-1px);
        }

        .gradient-btn-editorial:active:not(.disabled) {
          transform: translateY(0);
        }

        .gradient-btn-editorial.disabled {
          opacity: 0.4;
          cursor: not-allowed;
          background: var(--text-secondary);
          border-color: var(--text-secondary);
        }

        .gradient-btn-inner {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: -0.01em;
          width: 100%;
          height: 100%;
          z-index: 2;
        }
      `}</style>
    </button>
  );
};

export default GradientButton;
