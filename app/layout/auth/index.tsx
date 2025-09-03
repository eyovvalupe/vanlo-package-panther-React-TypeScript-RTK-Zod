import React from "react";
import Header from "./Header";
import Footer from "./Footer";

type Props = {
  children: React.ReactNode;
};

const AuthLayout = ({ children }: Props) => {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
        {children}
      </div>

      <Footer />
    </div>
  );
};

export default AuthLayout;
