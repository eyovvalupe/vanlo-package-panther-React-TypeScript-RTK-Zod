import { Outlet, Links, Meta } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

const AuthLayout = () => {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&amp;display=swap"/>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/meyer-reset/2.0/reset.min.css" precedence="default"/>

        <Meta />
        <Links />
      </head>
      <body>
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
          <Header />

          <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
            <Outlet />
          </div>

          <Footer />
        </div>
      </body>
    </html>
  );
};

export default AuthLayout;
