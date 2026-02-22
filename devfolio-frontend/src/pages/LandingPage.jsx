import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <header className="flex flex-col md:flex-row items-center justify-between px-10 py-20">
        <div className="md:w-1/2">
          <h1 className="text-4xl font-bold mb-6">Build Your Developer Portfolio in Minutes</h1>
          <p className="mb-6">Create your professional portfolio, showcase your projects, and get noticed by recruiters.</p>
          <Link to="/register" className="px-6 py-3 bg-blue-600 text-white rounded-md">Create Portfolio</Link>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0">
          <img src="/mockup.png" alt="Portfolio Mockup" className="rounded shadow-lg"/>
        </div>
      </header>

      <section className="px-10 py-20">
        <h2 className="text-2xl font-bold mb-8">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white shadow rounded text-center">
            <div className="text-3xl mb-3">1️⃣</div>
            <h3 className="font-bold mb-2">Create Account</h3>
            <p>Sign up to start building your portfolio.</p>
          </div>
          <div className="p-6 bg-white shadow rounded text-center">
            <div className="text-3xl mb-3">2️⃣</div>
            <h3 className="font-bold mb-2">Build Portfolio</h3>
            <p>Add your skills, projects, and experience.</p>
          </div>
          <div className="p-6 bg-white shadow rounded text-center">
            <div className="text-3xl mb-3">3️⃣</div>
            <h3 className="font-bold mb-2">Share Link</h3>
            <p>Share your live portfolio with recruiters.</p>
          </div>
        </div>
      </section>
    </div>
  );
}