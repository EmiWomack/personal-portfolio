
/* =================================
   INTERACTIVE PROJECT FILTERS
================================= */

function initializeProjectFilters() {

    const filterPanel = document.querySelector(
        ".project-filter-panel"
    );

    const filterContainer = document.getElementById(
        "project-filters"
    );

    const projectCount = document.getElementById(
        "project-count"
    );

    const projects = document.querySelectorAll(
        ".portfolio-project"
    );

    if (!filterPanel || !filterContainer ||
        !projectCount || projects.length === 0) {
        return;
    }

    // Collect all unique project technologies

    const technologies = new Set();

    projects.forEach(project => {

        const tags = project.querySelectorAll(
            ".project-tags li"
        );

        tags.forEach(tag => {
            technologies.add(tag.textContent.trim());
        });

    });

    // Create the list of available filters

    const filters = [
        "All Projects",
        ...Array.from(technologies).sort()
    ];

    // Filter the project cards

    function filterProjects(selectedFilter) {

        let visibleCount = 0;

        projects.forEach(project => {

            const tags = Array.from(
                project.querySelectorAll(".project-tags li")
            ).map(tag => tag.textContent.trim());

            const matches =
                selectedFilter === "All Projects" ||
                tags.includes(selectedFilter);

            project.hidden = !matches;

            if (matches) {
                visibleCount++;
            }

        });

        projectCount.textContent =
            `Showing ${visibleCount} of ${projects.length} projects`;

    }

    // Create each filter button

    filters.forEach(filter => {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = filter;
        button.classList.add("filter-button");

        const isDefault = filter === "All Projects";

        button.classList.toggle("active", isDefault);
        button.setAttribute("aria-pressed", String(isDefault));

        button.addEventListener("click", () => {

            filterContainer.querySelectorAll("button")
                .forEach(filterButton => {

                    filterButton.classList.remove("active");

                    filterButton.setAttribute(
                        "aria-pressed",
                        "false"
                    );

                });

            button.classList.add("active");

            button.setAttribute("aria-pressed", "true");

            filterProjects(filter);

        });

        filterContainer.appendChild(button);

    });

    // Display all projects initially

    filterProjects("All Projects");

    filterPanel.hidden = false;

}

initializeProjectFilters();
