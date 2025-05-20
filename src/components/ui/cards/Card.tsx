import { classNames } from 'primereact/utils';
import React from 'react';
import { Card as PrimeCard } from 'primereact/card';
// import classNames from 'classnames';

type CardProps = {
  children: React.ReactNode;
  className?: string;
  shadow?: boolean;
  rounded?: boolean;
  bordered?: boolean;
  onClick?: () => void;
  title?: React.ReactNode;
  subTitle?: React.ReactNode;
  header?: React.ReactNode;
  footer?: React.ReactNode;
};

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  shadow = true,
  rounded = true,
  bordered = false,
  onClick,
  title,
  subTitle,
  header,
  footer,
}) => {
  const cardClassName = classNames(
    'bg-white',
    shadow && 'shadow-card',
    rounded && 'rounded-2xl',
    bordered && 'border border-neutral-100',
    'p-6',
    className,
  );

  return (
    <PrimeCard
      className={cardClassName}
      onClick={onClick}
      title={title}
      subTitle={subTitle}
      header={header}
      footer={footer}
    >
      {children}
    </PrimeCard>
  );
};

export default Card;
