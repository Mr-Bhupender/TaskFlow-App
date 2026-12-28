import { useContext, useState } from "react";
import "./App.css";
import AllProjectsList from "./components/AllProjectList";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Summary from "./components/Summary";
import CreateProject from "./components/CreateProject";
import AllProjectsContextProvider from "./store/AllProjectsContext";
import { AllProjectsContext } from "./store/AllProjectsContextValue";

function AppContent() {
  const [selectedTab, setSelectedTab] = useState("Dashboard");
  const [selectedProject, setSelectedProject] = useState(null);

  const { projectList, deleteProject } = useContext(AllProjectsContext);

  // Open the project form when the dashboard's New Project button is clicked.
  const handleClickNewProjectBtn = () => {
    setSelectedProject(null);
    setSelectedTab("Project");
  };

  const handleEditProject = (ProjectId) => {
    const project = projectList.find((item) => item.id === ProjectId);
    setSelectedProject(project);
    setSelectedTab("Project");
  };

  const handleDeleteProject = (projectId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?",
    );

    if (confirmed) {
      deleteProject(projectId);
    }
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
              onClickEdit={handleEditProject}
              onClickDelete={handleDeleteProject}
              summary={<Summary SummaryCardsList={SummaryCards} />}
            />
          ) : selectedTab === "Project" ? (
            <CreateProject
              setSelectedTab={setSelectedTab}
              editProject={selectedProject}
            />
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
