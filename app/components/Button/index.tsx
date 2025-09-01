import './Button.scss';

export default function Button({children, ...props}: React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>) {
  return (
    <button {...props}>
      {children}
    </button>
  );
}
