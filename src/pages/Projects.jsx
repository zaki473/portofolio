import ProjectCard from "../components/ProjectCard";

const Projects = () => {
  return (
    <section style={{ padding: "40px" }}>
      <h2>Projects</h2>

      <ProjectCard
        title="E-Commerce Website"
        description="React + Laravel"
      />

      <ProjectCard
        title="Digital Library"
        description="Java OOP"
      />
    </section>
  );
};

export default Projects;
