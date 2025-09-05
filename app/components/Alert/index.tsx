import warningTriangle from './warning-triangle.svg';
import './Alert.scss';

export default function Alert({ children }: { children?: React.ReactNode }) {
  return (
    <div className="alert">
      <img className="warning-triangle-icon" alt="" src={warningTriangle} />
      <div className="content">
        <div className="text">
          <div className="get-immediate-alerts-container">{children}</div>
        </div>
      </div>
    </div>
  );
}
