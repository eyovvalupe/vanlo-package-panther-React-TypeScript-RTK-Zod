import './Button.scss';

export default function Button({children, className, ...props}: React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>) {
  return (
    <button className={"app-button" + (className ? " " + className : "")} {...props}>
      {children}
    </button>
  );
}
