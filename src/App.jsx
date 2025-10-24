import React from "react";
import Header from "./Components/Header";
import DashBoard1 from "./Components/DashBoard1";

function App() {
  const user = {
    name: "Abdur Rob",
    photoURL: "https://i.pravatar.cc/150?img=12",
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header user={user} />

      <main className="flex-1 overflow-y-auto">
        <DashBoard1></DashBoard1>
      </main>
    </div>
  );
}

export default App;
