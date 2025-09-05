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

const Flex = (props: Props) => {
  const { row, column, children, className, gap } = props;

  let style = props.style || {};
  if (gap) {
    style = {
      ...(props.style || {}),
      gap: typeof gap === 'number' ? `${gap}px` : gap,
    };
  }

  return (
    <div className={clsx('flex', className, row && 'row', column && 'column')} {...props} style={style}>
      {children}
    </div>
  );
};

export default Flex;
