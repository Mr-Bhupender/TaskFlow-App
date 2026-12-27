import { useContext, useRef } from "react";
import styles from "../styles/CreateProject.module.css";
import { AllProjectsContext } from "../store/AllProjectsContextValue";

const CreateProject = () => {
  //import addNewProject from store  AllProjectsContext
  const { addNewProject } = useContext(AllProjectsContext);

  const titleElement = useRef();
  const descriptionElement = useRef();
  const statusElement = useRef();

  const handleSubmit = (event) => {
    event.preventDefault();

    // Split statuses at commas, trim extra spaces adn remove empty spaces.
    const title = titleElement.current.value;
    const description = descriptionElement.current.value;
    const status = statusElement.current.value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean)//removes empty status

    // Reset the form fields after saving their values for the new project.
    titleElement.current.value = "";
    descriptionElement.current.value = "";
    statusElement.current.value = "";

    addNewProject(title, description, status);
  };

  return (
    <main className={styles.page}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>Add a Project</span>
          <h1 className={styles.title}>Create a Project</h1>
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
            ref={titleElement}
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
            ref={descriptionElement}
            className={`${styles.input} ${styles.textarea}`}
            id="Project_description"
            placeholder="Enter post description"
            rows={5}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="Project_status" className={styles.label}>
            Status
          </label>
          <input
            type="text"
            ref={statusElement}
            className={styles.input}
            id="Project_status"
            placeholder="Add Status separated by commas"
            required
          />
        </div>
        <div className={styles.confirmation}>
          <input type="checkbox" id="confirmProject" required />
          <label htmlFor="confirmProject">
            I’m ready to share this Project.
          </label>
        </div>
        <button type="submit" className={styles.submitButton}>
          Publish Project <span aria-hidden="true">→</span>
        </button>
      </form>
    </main>
  );
};
export default CreateProject;
