import { useReducer } from "react";
import { AllProjectsContext } from "./AllProjectsContextValue";

const ProjectListReducer = (currProjectList, action) => {
  let updateProjectList = currProjectList;
  if (action.type === "Add_New_Project") {
    // Create a new list with the submitted project appended; keep existing projects intact.
    updateProjectList = [...currProjectList, action.payload.newProject];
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
        handleAllProjects,
      }}
    >
      {children}
    </AllProjectsContext.Provider>
  );
};
export default AllProjectsContextProvider;
