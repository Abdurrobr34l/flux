import React from "react";
import Header from "./Components/Header";

function App() {
  const user = { name: "Abdur Rob", photoURL: "" };

  return (
    <div className="flex flex-col h-screen w-screen bg-neutral">
      <Header user={user} />
      <main className="flex-1 p-6">Main Content</main>
    </div>
  );
}

export default App;
