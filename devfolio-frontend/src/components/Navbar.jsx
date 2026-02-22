import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-white shadow-md">
      <div className="text-2xl font-bold text-blue-600">DevFolio</div>
      <div className="space-x-6">
        <Link to="/">Features</Link>
        <Link to="/templates">Templates</Link>
        <Link to="/analytics">Analytics</Link>
        <Link to="/login" className="px-4 py-2 bg-blue-600 text-white rounded">Login</Link>
      </div>
    </nav>
  );
}