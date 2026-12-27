import { createContext } from "react";

export const AllProjectsContext = createContext({
  projectList: [],
  addNewProject: () => {},
  handleAllProjects: [],
});
