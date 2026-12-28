import { useReducer } from "react";
import { AllProjectsContext } from "./AllProjectsContextValue";

const ProjectListReducer = (currProjectList, action) => {
  let updateProjectList = currProjectList;
  if (action.type === "Add_New_Project") {
    // Create a new list with the submitted project appended; keep existing projects intact.
    updateProjectList = [...currProjectList, action.payload.newProject];
  } else if (action.type === "Update_Project") {
    updateProjectList = currProjectList.map((project) =>
      project.id === action.payload.project.id ? action.payload.project : project
    );
  } else if (action.type === "Delete_Project") {
    updateProjectList = currProjectList.filter(
      (project) => project.id !== action.payload.projectId
    );
  }
  return updateProjectList;
};

const AllProjectsContextProvider = ({ children }) => {
  // Start with no projects; this state lasts only while the app is open.
  const [projectList, dispatchProjectList] = useReducer(ProjectListReducer, []);

  const addNewProject = (title, description, priority) => {
    const newProject = {
      id: crypto.randomUUID(),
      title,
      description,
      priority,
    };
    dispatchProjectList({
      type: "Add_New_Project",
      payload: { newProject: newProject },
    });
  };
  const updateProject = (project) => {
    dispatchProjectList({
      type: "Update_Project",
      payload: { project },
    });
  };
  const deleteProject = (projectId) => {
    dispatchProjectList({
      type: "Delete_Project",
      payload: { projectId },
    });
  };
 
  const handleAllProjects = [
    //import the projectList from the store
    ...projectList.map((newproject) => ({
      ...newproject,
      button: "...",
    })),
  ];

  return (
    <AllProjectsContext.Provider
      value={{
        projectList,
        addNewProject,
        updateProject,
        deleteProject,
        handleAllProjects,
      }}
    >
      {children}
    </AllProjectsContext.Provider>
  );
};
export default AllProjectsContextProvider;
