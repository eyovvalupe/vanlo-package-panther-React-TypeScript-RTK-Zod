import React from 'react';
import clsx from 'clsx';
import './Flex.scss';

type Props = {
  row?: boolean;
  column?: boolean;
  children: React.ReactNode;
  className?: string;
  gap?: string | number;
} & React.HTMLAttributes<HTMLDivElement>;

const Flex = ({ row, column, children, className, gap, style, ...rest }: Props) => {
  const mergedStyle = gap
    ? { ...style, gap: typeof gap === 'number' ? `${gap}px` : gap }
    : style;

  return (
    <div
      className={clsx('flex', className, row && 'row', column && 'column')}
      style={mergedStyle}
      {...rest} // rest now only contains valid HTML attributes
    >
      {children}
    </div>
  );
};

export default Flex;
