import React from 'react';
import clsx from 'clsx';
import './ListItemText.scss';

interface ListItemTextProps {
  children: React.ReactNode;
  sx?: React.CSSProperties;
  className?: string;
}

const ListItemText: React.FC<ListItemTextProps> = ({ children, sx, className }) => {
  return (
    <span className={clsx('list-item-text', className)} style={sx}>
      {children}
    </span>
  );
};

export default ListItemText;
