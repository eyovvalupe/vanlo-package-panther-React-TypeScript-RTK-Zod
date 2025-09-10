import logo from './logo.svg';
import logoText from './logo-text.svg';
import { Link, useLocation } from 'react-router';
import './Header.scss';
import type { AppDispatch } from 'store';
import { useDispatch } from 'react-redux';
import { reset } from 'features/auth/authSlice';
import { useNavigate } from 'react-router';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isLoginRoute = location.pathname.startsWith('/login');
  const dispatch = useDispatch<AppDispatch>();

  const clear = () => {
    dispatch(reset());
    navigate('/login')
  }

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
              <button className="create-btn"><span className='login'>Create Account</span></button>
            </Link>
          </>
        ) : (
          <>
            <span>Already have an account?</span>
            <button onClick={clear} className="create-btn"><span className='login'>Log in</span></button>
          </>
        )}
      </div>
    </div>
  );
};

export default Header;
