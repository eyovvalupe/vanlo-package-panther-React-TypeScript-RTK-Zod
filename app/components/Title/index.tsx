import arrowLeftIcon from './arrow-left.svg';
import { Link } from 'react-router';

import './Title.scss';

const Title = ({ children }: React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className="m-page-title">
      <div className="arrow-left-parent">
        <Link to=".." relative="path">
          <img className="arrow-left-icon" alt="" src={arrowLeftIcon} />
        </Link>
        <div className="frame-wrapper">
          <div className="title-wrapper">
            <div className="title">{children}</div>
          </div>
        </div>
      </div>
      <div className="avatar-wrapper">
        <div className="avatar">
          <div className="m-page-title-avatar"></div>
          <div className="a">A</div>
          <div className="dot"></div>
        </div>
      </div>
    </div>
  );
};

export default Title;
