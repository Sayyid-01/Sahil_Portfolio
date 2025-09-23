export const scrollToSection = (id) => {
  const section = document.getElementById(id.toLowerCase());
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};
