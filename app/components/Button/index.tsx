import clsx from 'clsx';
import LoadingSpinner from '../LoadingSpinner';

import './Button.scss';

type Props = React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> & {
  children: React.ReactNode;
  white?: boolean;
  submit?: boolean;
  plain?: boolean;
  red?: boolean;
  loading?: boolean;
};

export default function Button({ children, white, red, plain, submit, loading, ...props }: Props) {
  return (
    <button
      {...props}
      className={clsx(props.className, white && 'white', red && 'red', plain && 'plain', loading && 'loading')}
      type={props.type || (submit ? 'submit' : 'button')}
      disabled={props.disabled || loading}
    >
      {loading && <LoadingSpinner size={16} className="button-spinner" />}
      <span className={loading ? 'button-text loading' : 'button-text'}>{children}</span>
    </button>
  );
}
