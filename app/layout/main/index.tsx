import { Outlet, Links, Meta, NavLink } from 'react-router';
import support from './support.svg';
import shipments from './shipments.svg';
import settings from './settings.svg';
import reports from './reports.svg';
import rates from './rates.svg';
import logo from './logo.svg';
import logoText from './logo-text.svg';
import arrowLeft from './arrow-left.svg';
import { useLocation } from 'react-router';
import './MainLayout.scss';
import clsx from 'clsx';

const MainLayout = () => {
  const location = useLocation();
  const pathName = ['connect', 'edit'];
  const hide = pathName.some((name) => location.pathname.includes(name));

  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/vite.svg" />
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
        <div className="layout">
          <div className={clsx('m-nav-sidebar', { 'hide-sidebar': hide })}>
            <div className="container">
              <div className="a-logo">
                <img className="subtract-icon" alt="" src={logo} />
                <img className="vector-icon" alt="" src={logoText} />
              </div>
              <div className="items">
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'sidebar-navigation-items' : 'm-nav-sidebar-sidebar-navigation-items'
                  }
                  to="/shipments"
                >
                  <div className="list-left-item">
                    <div className="left-content">
                      <img className="icon" alt="" src={shipments} />
                      <div className="title">Shipments & Batches</div>
                    </div>
                  </div>
                </NavLink>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'sidebar-navigation-items' : 'm-nav-sidebar-sidebar-navigation-items'
                  }
                  to="/rates"
                >
                  <div className="list-left-item">
                    <div className="left-content">
                      <img className="icon" alt="" src={rates} />
                      <div className="title">Rates</div>
                    </div>
                  </div>
                </NavLink>
                <div className="m-nav-sidebar-sidebar-navigation-items">
                  <div className="list-left-item">
                    <div className="left-content">
                      <img className="icon" alt="" src={reports} />
                      <div className="title">Reports</div>
                    </div>
                  </div>
                </div>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'sidebar-navigation-items' : 'm-nav-sidebar-sidebar-navigation-items'
                  }
                  to="/settings"
                >
                  <div className="list-left-item">
                    <div className="left-content">
                      <img className="icon" alt="" src={settings} />
                      <div className="title">Settings</div>
                    </div>
                  </div>
                </NavLink>
                <div className="m-nav-sidebar-sidebar-navigation-items">
                  <div className="list-left-item">
                    <div className="left-content">
                      <img className="icon" alt="" src={support} />
                      <div className="title">Support</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="group">
              <div className="m-nav-sidebar-container">
                <div className="toggle-text">
                  <div className="toggle">
                    <div className="ellipse"></div>
                  </div>
                  <div className="placeholder">Package Panther</div>
                </div>
                <div className="pro">Pro</div>
              </div>
              <div className="container2">
                <div className="button">
                  <img className="icon" alt="" src={arrowLeft} />
                  <div className="text">
                    <div className="m-nav-sidebar-button">Collapse</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="m-page">
            <div className="m-page-container">
              <Outlet />
            </div>
          </div>
        </div>
      </body>
    </html>
  );
};

export default MainLayout;
