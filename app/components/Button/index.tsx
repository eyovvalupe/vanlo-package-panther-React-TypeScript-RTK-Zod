import clsx from 'clsx';

import './Button.scss';

type Props = React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> & {
  children: React.ReactNode;
  white?: boolean;
  submit?: boolean;
  plain?: boolean;
  red?: boolean;
}

export default function Button({children, white, red, plain, submit, ...props}: Props) {
  return (
    <button {...props} className={clsx(props.className, white && 'white', red && 'red', plain && 'plain')} type={submit ? 'submit' : undefined}>
      {children}
    </button>
  );
}
