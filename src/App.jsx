import { useState } from "react";
import "./App.css";
import AllProjectsList from "./components/AllProjectList";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Summary from "./components/Summary";
import CreateProject from "./components/CreateProject";
import AllProjectsContextProvider from "./store/AllProjectsContext";

function AppContent() {
  const [selectedTab, setSelectedTab] = useState("Dashboard");

  // Open the project form when the dashboard's New Project button is clicked.
  const handleClickNewProjectBtn = () => {
    setSelectedTab("Project");
  };

  const SummaryCards = [
    {
      number: "156",
      task: "All projects",
    },
    {
      number: "96",
      task: "In Progress",
    },
    {
      number: "57",
      task: "Completed",
    },
    {
      number: "3",
      task: "At Risk Projects",
    },
  ];

 

  return (
    <div className="app">
      <div className="left">
        <Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
      </div>
      <div className="right">
        <div className="header">
          <Header />
        </div>
        <div className="main">
          {selectedTab === "Dashboard" ? (
            <AllProjectsList
              onClickNewProject={handleClickNewProjectBtn}
              summary={<Summary SummaryCardsList={SummaryCards} />}
            />
          ) : selectedTab === "Project" ? (
            <CreateProject setSelectedTab={setSelectedTab} />
          ) : (
            <section aria-live="polite">
              <h2>{selectedTab}</h2>
              <p>This section is not available yet.</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <AllProjectsContextProvider>
      <AppContent />
    </AllProjectsContextProvider>
  );
}

export default App;
