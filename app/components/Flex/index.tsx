import React from 'react';

import clsx from 'clsx';

import './Flex.scss';

type Props = {
  row?: boolean;
  column?: boolean;
  children: React.ReactNode;
  className?: string;
} & React.HTMLAttributes<HTMLDivElement>;

const Flex = (props: Props) => {
  const { row, column, children, className } = props;

  return (
    <div className={clsx('flex', className, row && 'row', column && 'column')} {...props}>
      {children}
    </div>
  )
}

export default Flex;
