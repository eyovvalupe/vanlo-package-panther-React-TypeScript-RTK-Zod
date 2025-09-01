import { NavLink } from "react-router";

const Index = () => {
  return (
    <div>
      <h1>Welcome to the Shipments Page</h1>
      <p>
        This page provides information about shipments.
        <NavLink to="/shipments/new">Create a new shipment</NavLink>
      </p>
    </div>
  );
};

export default Index;
