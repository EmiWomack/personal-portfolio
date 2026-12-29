console.log("JavaScript loaded successfully!");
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


/* =================================
   INTERACTIVE DEVELOPER TERMINAL
================================= */

const terminal = document.getElementById("portfolio-terminal");
const openTerminalButton = document.getElementById("open-terminal");
const closeTerminalButton = document.getElementById("close-terminal");
const terminalInput = document.getElementById("terminal-input");
const terminalForm = document.getElementById("terminal-form");
const terminalOutput = document.getElementById("terminal-output");

// Terminal command history

const commandHistory = [];

let historyIndex = 0;

let currentDraft = "";

// Available terminal commands

const availableCommands = [
    "help",
    "hello",
    "about",
    "education",
    "whoami",
    "projects",
    "skills",
    "contact",
    "open home",
    "open about",
    "open projects",
    "open resume",
    "open contact",
    "clear",
    "exit"
];
// Open the terminal

openTerminalButton.addEventListener("click", () => {
    terminal.showModal();
    terminalInput.focus();
});

// Close the terminal

closeTerminalButton.addEventListener("click", () => {
    terminal.close();
});

// Close when clicking outside the terminal

terminal.addEventListener("click", (event) => {

    const bounds = terminal.getBoundingClientRect();

    const outside =
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom;

    if (event.target === terminal && outside) {
        terminal.close();
    }

});

// Display text inside the terminal

function printTerminalLine(
    message,
    className = "terminal-response"
) {

    const line = document.createElement("p");

    line.textContent = message;

    line.classList.add(className);

    terminalOutput.appendChild(line);

    terminalOutput.scrollTop =
        terminalOutput.scrollHeight;

}

// Retrieve portfolio projects

function displayProjects() {

    const projects = document.querySelectorAll(
        ".portfolio-project h3"
    );

    printTerminalLine(
        "SELECTED WORKS",
        "terminal-heading"
    );

    projects.forEach((project, index) => {

        const projectName =
            project.textContent.trim();

        printTerminalLine(
            `${index + 1}. ${projectName}`
        );

    });

    printTerminalLine(
        "Type 'open projects' to explore more."
    );

}


// Retrieve technologies from project tags

function displaySkills() {

    const tags = document.querySelectorAll(
        ".project-tags li"
    );

    const skills = new Set();

    tags.forEach(tag => {

        skills.add(tag.textContent.trim());

    });

    const sortedSkills =
        Array.from(skills).sort();

    printTerminalLine(
        "TECHNICAL TOOLKIT",
        "terminal-heading"
    );

    sortedSkills.forEach(skill => {

        printTerminalLine("✧ " + skill);

    });

    printTerminalLine(
        `Total technologies: ${skills.size}`
    );

}


// Navigate to a portfolio section

function navigateToSection(sectionId) {

    const section =
        document.getElementById(sectionId);

    if (!section) {

        printTerminalLine(
            "Section not found.",
            "terminal-error"
        );

        return;

    }

    terminal.close();

    section.scrollIntoView({
        block: "start"
    });

}


// Display available commands

function displayHelp() {

    printTerminalLine(
        "AVAILABLE COMMANDS",
        "terminal-heading"
    );

    printTerminalLine(
        "ABOUT ME",
        "terminal-heading"
    );

    printTerminalLine(
        "about      - My biography\n" +
        "education  - My education\n" +
        "whoami     - Visitor information"
    );

    printTerminalLine(
        "PORTFOLIO",
        "terminal-heading"
    );

    printTerminalLine(
        "projects   - View projects\n" +
        "skills     - View technologies\n" +
        "contact    - Contact information"
    );

    printTerminalLine(
        "NAVIGATION",
        "terminal-heading"
    );

    printTerminalLine(
        "open home\n" +
        "open about\n" +
        "open projects\n" +
        "open resume\n" +
        "open contact"
    );

    printTerminalLine(
        "SYSTEM",
        "terminal-heading"
    );

    printTerminalLine(
        "help       - Command list\n" +
        "hello      - Say hello\n" +
        "clear      - Clear terminal\n" +
        "exit       - Close terminal"
    );

}
// Process terminal commands

terminalForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const command = terminalInput.value.trim();

    if (command === "") {
        return;
    }

    // Save the command to history

    if (commandHistory[commandHistory.length - 1] !== command) {
        commandHistory.push(command);
    }

    historyIndex = commandHistory.length;

    currentDraft = "";

    printTerminalLine(
        "visitor@emi:~ $ " + command,
        "terminal-command"
    );

    terminalInput.value = "";

    const normalizedCommand =
        command.toLowerCase().replace(/\s+/g, " ");

    switch (normalizedCommand) {

        case "help":
            displayHelp();
            break;

        case "hello":
            printTerminalLine(
                "Hello, visitor! Welcome to my digital world. ♡"
            );
            break;

        case "about":
            printTerminalLine(
                "I'm Emi Womack, a Computer Science graduate " +
                "from Jacksonville State University. " +
                "I'm passionate about software development, " +
                "game development, web development, and cybersecurity."
            );
            break;

        case "education":
            printTerminalLine(
                "Jacksonville State University\n" +
                "Bachelor's Degree in Computer Science"
            );
            break;

        case "whoami":
            printTerminalLine(
                "You are a visitor exploring Emi's digital world. ♡"
            );
            break;

        case "projects":
            displayProjects();
            break;

        case "skills":
            displaySkills();
            break;

        case "contact":
            printTerminalLine(
                "Let's connect!\n" +
                "Visit my contact section for email, GitHub, " +
                "and LinkedIn.\n" +
                "Type 'open contact' to navigate there."
            );
            break;

        case "open home":
            navigateToSection("home");
            break;

        case "open about":
            navigateToSection("about");
            break;

        case "open projects":
            navigateToSection("projects");
            break;

        case "open resume":
            navigateToSection("resume");
            break;

        case "open contact":
            navigateToSection("contact");
            break;

        case "clear":
            terminalOutput.textContent = "";
            break;

        case "exit":
            terminal.close();
            break;

        default:
            printTerminalLine(
                "Command not found. Type 'help' " +
                "to view available commands.",
                "terminal-error"
            );

    }

    if (terminal.open) {
        terminalInput.focus();
    }

});


// Terminal keyboard controls

terminalInput.addEventListener("keydown", (event) => {

    // Previous command

    if (event.key === "ArrowUp") {

        event.preventDefault();

        if (historyIndex === commandHistory.length) {
            currentDraft = terminalInput.value;
        }

        if (historyIndex > 0) {

            historyIndex--;

            terminalInput.value =
                commandHistory[historyIndex];

        }

    }

    // Next command

    else if (event.key === "ArrowDown") {

        event.preventDefault();

        if (historyIndex < commandHistory.length) {

            historyIndex++;

            terminalInput.value =
                historyIndex === commandHistory.length
                    ? currentDraft
                    : commandHistory[historyIndex];

        }

    }

    // Autocomplete command

    else if (event.key === "Tab" && !event.shiftKey) {

        const input =
            terminalInput.value.trim().toLowerCase();

        if (input === "") {
            return;
        }

        const matches = availableCommands.filter(
            command => command.startsWith(input)
        );

        if (matches.length === 1 && matches[0] !== input) {

            event.preventDefault();

            terminalInput.value = matches[0];

        }

        else if (matches.length > 1) {

            event.preventDefault();

            printTerminalLine(
                matches.join("   "),
                "terminal-response"
            );

        }

    }

    // Clear terminal with Ctrl + L

    else if (event.ctrlKey && event.key.toLowerCase() === "l") {

        event.preventDefault();

        terminalOutput.textContent = "";

    }

});

