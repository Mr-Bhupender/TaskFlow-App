import { useContext, useState } from "react";
import styles from "../styles/CreateProject.module.css";
import { AllProjectsContext } from "../store/AllProjectsContextValue";

const CreateProject = ({ setSelectedTab, editProject }) => {
  const { addNewProject, updateProject } = useContext(AllProjectsContext);

  const [title, setTitle] = useState(editProject?.title ?? "");
  const [description, setDescription] = useState(
    editProject?.description ?? "",
  );
  const [priority, setPriority] = useState(editProject?.priority ?? "");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (editProject) {
      updateProject({ ...editProject, title, description, priority });
    } else {
      addNewProject(title, description, priority);
    }
    setTitle("");
    setDescription("");
    setPriority("");
    setSelectedTab("Dashboard");
  };

  return (
    <main className={styles.page}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>
            {editProject ? "Edit a Project" : "Add a Project"}
          </span>
          <h1 className={styles.title}>
            {editProject ? "Update Project" : "Create a Project"}
          </h1>
          <p className={styles.intro}>
            Write a Project and manage it with the TaskFlow.
          </p>
        </header>
        <div className={styles.field}>
          <label htmlFor="Project_title" className={styles.label}>
            Project-Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            className={styles.input}
            id="Project_title"
            placeholder="Enter your Project-Title"
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="Project_description" className={styles.label}>
            Description
          </label>
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className={`${styles.input} ${styles.textarea}`}
            id="Project_description"
            placeholder="Enter post description"
            rows={5}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="Project_priority" className={styles.label}>
            Priority
          </label>
          <select
            name="priority"
            value={priority}
            id="Project_priority"
            className={`${styles.input} ${styles.select}`}
            onChange={(event) => setPriority(event.target.value)}
            required
          >
            <option value="" disabled>
              Select a priority
            </option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>
        <div className={styles.confirmation}>
          <input type="checkbox" id="confirmProject" required />
          <label htmlFor="confirmProject">
            I’m ready to share this Project.
          </label>
        </div>
        <button type="submit" className={styles.submitButton}>
          {editProject ? "Update Project" : "Publish Project"}{" "}
          <span aria-hidden="true">→</span>
        </button>
      </form>
    </main>
  );
};

export default CreateProject;
