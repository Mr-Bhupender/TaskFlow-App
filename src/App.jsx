import "./App.css";
import AllProjects from "./components/AllProjects";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Summary from "./components/Summary";

function App() {
  return (
    <div className="app">
      <div className="left">
        <Sidebar/>
      </div>
      <div className="right">
        <div className="header">
          <Header/>
        </div>
        <div className="main">
          <Summary />
          <AllProjects/>
        </div>
      </div>
    </div>
  )
}

export default App;
