import logo from './logo.svg';
import logoText from './logo-text.svg';
import { Link, useLocation } from 'react-router';
import './Header.scss';

const Header = () => {
  const location = useLocation();
  const isLoginRoute = location.pathname.startsWith('/login');

  return (
    <div className="auth-header">
      <div className="logo">
        <img src={logo} alt="Package Panther" />
        <img src={logoText} alt="Package Panther" />
      </div>
      <div className="cta">
        {isLoginRoute ? (
          <>
            <span>Don't have an account?</span>
            <Link to="/signup">
              <button className="create-btn">Create Account</button>
            </Link>
          </>
        ) : (
          <>
            <span>Already have an account?</span>
            <Link to="/login">
              <button className="create-btn">Log in</button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Header;
