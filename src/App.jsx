import "./App.css";
import AllProjects from "./components/AllProjects";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Summary from "./components/Summary";

function App() {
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

  const AllProjectsobj = [
    {
      heading: "Web designing",
      button: "...",
      tags: ["In Progress", "High"],
      description:
        "Build a responsive, modern web interface that reflects the brand and makes essential content easy to navigate.",
    },
    {
      heading: "Mobile App Develepment",
      button: "...",
      tags: ["In Progress", "High"],
      description:
        "Develop a cross-platform mobile app with intuitive screens, reliable interactions, and a polished user experience.",
    },
    {
      heading: "Api Integreation",
      button: "...",
      tags: ["In Progress", "Medium"],
      description:
        "Connect internal and third-party APIs, standardize data flows, and handle authentication and error cases consistently.",
    },
    {
      heading: "Data base Migration",
      button: "...",
      tags: ["Completed", "High"],
      description:
        "Move application data to the new database securely, preserving integrity and minimizing downtime during the transition.",
    },
  ];
  return (
    <div className="app">
      <div className="left">
        <Sidebar />
      </div>
      <div className="right">
        <div className="header">
          <Header />
        </div>
        <div className="main">
          <Summary SummaryCardsList={SummaryCards} />
          <AllProjects AllProjectsList={AllProjectsobj} />
        </div>
      </div>
    </div>
  );
}

export default App;
