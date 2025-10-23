import React from "react";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";

function App() {
  const user = { name: "Abdur Rob", photoURL: "" };

  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      {/* Header */}
      <Header user={user} />

      {/* Body (Sidebar + Main Content) */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar (below header) */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <h1 className="text-2xl font-bold mb-4">Main Dashboard Area</h1>
          <p className="text-sm opacity-70">
            This is where your charts, analytics, and data will appear.
          </p>
        </main>
      </div>
    </div>
  );
}

export default App;
