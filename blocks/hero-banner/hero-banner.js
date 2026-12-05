
export default function decorate(block) {
  const contentWrapper = block.querySelector(":scope > div");

  if (!contentWrapper) return;

  const columns = [...contentWrapper.children];

  // Content section
  const content = columns[0];

  if (content) {
    content.classList.add("hero-banner-content");

    const headingText = content.querySelector("p:first-child");

    if (headingText) {
      const heading = document.createElement("h1");
      heading.textContent = headingText.textContent.trim();
      headingText.replaceWith(heading);
    }

    const description = content.querySelector("p");

    if (description) {
      description.classList.add("hero-banner-description");
    }
  }

  // CTA section
  const actionColumn = columns[1];

  if (actionColumn) {
    actionColumn.classList.add("hero-banner-actions");

    const buttonText =
      actionColumn.querySelector("p")?.textContent.trim() || "Register Now";

    const button = document.createElement("a");

    button.className = "hero-banner-button";
    button.href = "/registration";
    button.textContent = buttonText;
    button.setAttribute("aria-label", "Register for the gym championship");

    actionColumn.replaceChildren(button);
  }

  block.classList.add("hero-banner-enhanced");
}
