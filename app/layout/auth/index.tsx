import { Outlet, Links, Meta } from 'react-router';
import Header from './Header';
import Footer from './Footer';
import pawLeft from './paw-left.svg';
import pawRight from './paw-right.svg';
import './AuthLayout.scss';

const AuthLayout = () => {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&amp;display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/meyer-reset/2.0/reset.min.css"
          precedence="default"
        />

        <Meta />
        <Links />
      </head>
      <body>
        <div className="auth-layout">
          <Header />

          <div className="auth-content">
            <div className="paw-decorations">
              <img src={pawLeft} alt="" className="paw-left" />
              <img src={pawRight} alt="" className="paw-right" />
            </div>
            <Outlet />
          </div>

          <Footer />
        </div>
      </body>
    </html>
  );
};

export default AuthLayout;
