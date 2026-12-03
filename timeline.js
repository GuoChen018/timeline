// Timeline Generator
document.addEventListener('DOMContentLoaded', () => {
    initializeTimeline();
});

function initializeTimeline() {
    generateTimeScales();
    setupEventListeners();
    loadProjects(); // Load and display existing projects
    createTodayMarker(); // Add today marker
    
    // Ensure timeline has a minimum width to show full year
    ensureTimelineWidth();
    
    // Update today marker position periodically
    setInterval(updateTodayMarkerPosition, 60000); // Update every minute
}

// Generate date scales (quarters, months, days)
function generateTimeScales() {
    const today = new Date();
    
    // Start from beginning of current quarter
    const startDate = new Date(today);
    const currentQuarter = Math.floor(today.getMonth() / 3);
    startDate.setMonth(currentQuarter * 3); // Set to first month of the quarter
    startDate.setDate(1); // Set to first day of month
    
    // Calculate end date (start + 1 year)
    const endDate = new Date(startDate);
    endDate.setFullYear(endDate.getFullYear() + 1);
    
    generateQuarterScale(startDate, endDate);
    generateMonthScale(startDate, endDate);
    generateDayScale(startDate, endDate);
    
    // Generate grid lines for days
    generateGridLines(startDate, endDate);
}

function generateQuarterScale(startDate, endDate) {
    const quarterScale = document.querySelector('.timeline-scale-quarters');
    quarterScale.innerHTML = '';
    
    // Create wrapper div
    const wrapper = document.createElement('div');
    wrapper.className = 'scale-wrapper';
    quarterScale.appendChild(wrapper);
    
    let currentDate = new Date(startDate);
    
    // Make sure we're at the start of a quarter
    const startQuarter = Math.floor(currentDate.getMonth() / 3);
    currentDate.setMonth(startQuarter * 3);
    currentDate.setDate(1);
    
    while (currentDate < endDate) {
        const quarter = Math.floor(currentDate.getMonth() / 3) + 1;
        const year = currentDate.getFullYear().toString().substr(2); // Get last 2 digits
        
        const quarterDiv = document.createElement('div');
        quarterDiv.className = 'quarter-marker';
        quarterDiv.textContent = `Q${quarter}'${year}`;
        
        // Calculate quarter width based on days
        const quarterEnd = new Date(currentDate);
        quarterEnd.setMonth(quarterEnd.getMonth() + 3);
        if (quarterEnd > endDate) {
            quarterEnd.setTime(endDate.getTime());
        }
        
        const daysInQuarter = Math.floor((quarterEnd - currentDate) / (1000 * 60 * 60 * 24));
        const width = daysInQuarter * 24; // 24px per day
        
        quarterDiv.style.width = `${width}px`;
        
        wrapper.appendChild(quarterDiv);
        
        // Move to next quarter
        currentDate.setMonth(currentDate.getMonth() + 3);
    }
}

function generateMonthScale(startDate, endDate) {
    const monthScale = document.querySelector('.timeline-scale-months');
    monthScale.innerHTML = '';
    
    // Create wrapper div
    const wrapper = document.createElement('div');
    wrapper.className = 'scale-wrapper';
    monthScale.appendChild(wrapper);
    
    let currentDate = new Date(startDate);
    currentDate.setDate(1); // Start at the beginning of the month
    
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    while (currentDate < endDate) {
        const monthMarker = document.createElement('div');
        monthMarker.className = 'month-marker';
        monthMarker.textContent = months[currentDate.getMonth()];
        
        // Calculate month width based on days in month
        const monthEnd = new Date(currentDate);
        monthEnd.setMonth(monthEnd.getMonth() + 1);
        if (monthEnd > endDate) {
            monthEnd.setTime(endDate.getTime());
        }
        
        const daysInMonth = Math.floor((monthEnd - currentDate) / (1000 * 60 * 60 * 24));
        const width = daysInMonth * 24; // 24px per day
        
        monthMarker.style.width = `${width}px`;
        
        wrapper.appendChild(monthMarker);
        
        // Move to next month
        currentDate.setMonth(currentDate.getMonth() + 1);
    }
}

function generateDayScale(startDate, endDate) {
    const dayScale = document.querySelector('.timeline-scale-days');
    dayScale.innerHTML = '';
    
    // Create wrapper div
    const wrapper = document.createElement('div');
    wrapper.className = 'scale-wrapper';
    dayScale.appendChild(wrapper);
    
    let currentDate = new Date(startDate);
    
    // Log the range we're generating
    console.log('Generating days from:', currentDate.toISOString());
    console.log('Until:', endDate.toISOString());
    
    let dayCount = 0;
    while (currentDate < endDate) {
        const dayMarker = document.createElement('div');
        dayMarker.className = 'day-marker';
        
        // Add specific classes for styling
        if (isToday(currentDate)) {
            dayMarker.classList.add('today');
            console.log('Adding today marker for:', currentDate.toISOString());
        }
        
        if (isWeekend(currentDate)) {
            dayMarker.classList.add('weekend');
        }
        
        if (currentDate.getDate() === 1) {
            dayMarker.classList.add('first-day');
        }
        
        dayMarker.textContent = currentDate.getDate();
        wrapper.appendChild(dayMarker);
        
        // Move to next day
        currentDate.setDate(currentDate.getDate() + 1);
        dayCount++;
    }
    
    console.log('Total days generated:', dayCount);
}

function generateGridLines(startDate, endDate) {
    const gridLines = document.querySelector('.timeline-grid-lines');
    gridLines.innerHTML = '';
    
    let currentDate = new Date(startDate);
    let dayCount = 0;
    
    while (currentDate < endDate) {
        // Add a line for each day
        const gridLine = document.createElement('div');
        gridLine.className = 'timeline-grid-line';
        // Add 12px (half day width) to center align with date
        gridLine.style.left = `${(dayCount * 24) + 12}px`; // 24px per day, +12px for center alignment
        
        // Make month dividers more prominent
        if (currentDate.getDate() === 1) {
            gridLine.classList.add('month-divider');
        }
        
        // Quarter dividers even more prominent
        if (currentDate.getDate() === 1 && currentDate.getMonth() % 3 === 0) {
            gridLine.classList.add('quarter-divider');
        }
        
        gridLines.appendChild(gridLine);
        
        // Move to next day
        currentDate.setDate(currentDate.getDate() + 1);
        dayCount++;
    }
}

// Helper functions
function isToday(date) {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
}

function isWeekend(date) {
    const day = date.getDay();
    return day === 0 || day === 6; // 0 is Sunday, 6 is Saturday
}

// Set up event listeners for interactions
function setupEventListeners() {
    // Add new project button
    const addProjectButton = document.querySelector('.add-project-button');
    if (addProjectButton) {
        addProjectButton.addEventListener('click', () => {
            showAddProjectDialog();
        });
    }
    
    // Zoom controls
    const zoomInButton = document.querySelector('.zoom-in-button');
    const zoomOutButton = document.querySelector('.zoom-out-button');
    
    if (zoomInButton && zoomOutButton) {
        zoomInButton.addEventListener('click', () => {
            // Implement zoom in functionality
            console.log('Zoom in clicked - functionality coming soon');
        });
        
        zoomOutButton.addEventListener('click', () => {
            // Implement zoom out functionality
            console.log('Zoom out clicked - functionality coming soon');
        });
    }
    
    // Synchronize scrolling between timeline content and scale headers
    const timelineMain = document.querySelector('.timeline-main');
    const quarterScale = document.querySelector('.timeline-scale-quarters');
    const monthScale = document.querySelector('.timeline-scale-months');
    const dayScale = document.querySelector('.timeline-scale-days');
    
    if (timelineMain) {
        // When main timeline is scrolled, update the header scales
        timelineMain.addEventListener('scroll', () => {
            // Get the scroll position
            const scrollLeft = timelineMain.scrollLeft;
            
            // Find the wrapper elements inside each scale
            const quarterWrapper = quarterScale.querySelector('.scale-wrapper');
            const monthWrapper = monthScale.querySelector('.scale-wrapper');
            const dayWrapper = dayScale.querySelector('.scale-wrapper');
            
            // Set margin-left on the wrappers for scrolling effect
            if (quarterWrapper) quarterWrapper.style.marginLeft = `-${scrollLeft}px`;
            if (monthWrapper) monthWrapper.style.marginLeft = `-${scrollLeft}px`;
            if (dayWrapper) dayWrapper.style.marginLeft = `-${scrollLeft}px`;
            
            // Log for debugging
            console.log(`Scrolled to ${scrollLeft}px`);
        });
        
        // Add horizontal mouse wheel scrolling support
        timelineMain.addEventListener('wheel', (e) => {
            if (e.shiftKey) {
                e.preventDefault();
                timelineMain.scrollLeft += e.deltaY;
            }
        }, { passive: false });
    }
}

// Show a dialog to add a new project
function showAddProjectDialog() {
    // Create a simple dialog
    const dialog = document.createElement('div');
    dialog.className = 'project-dialog';
    dialog.innerHTML = `
        <div class="project-dialog-content">
            <h3>Add New Project</h3>
            <div class="project-dialog-form">
                <label>
                    Title:
                    <input type="text" id="project-title-input" value="New Project">
                </label>
                <div class="date-inputs">
                    <label>
                        Start Date:
                        <input type="date" id="project-start-date" value="${formatDateForInput(new Date())}">
                    </label>
                    <label>
                        End Date:
                        <input type="date" id="project-end-date" value="${formatDateForInput(new Date(new Date().setDate(new Date().getDate() + 14)))}">
                    </label>
                </div>
                <div class="color-selector">
                    <label>Color:</label>
                    <div class="color-options">
                        <div class="color-option blue active" data-color="blue"></div>
                        <div class="color-option green" data-color="green"></div>
                        <div class="color-option gray" data-color="gray"></div>
                        <div class="color-option red" data-color="red"></div>
                        <div class="color-option pink" data-color="pink"></div>
                        <div class="color-option purple" data-color="purple"></div>
                        <div class="color-option teal" data-color="teal"></div>
                        <div class="color-option orange" data-color="orange"></div>
                        <div class="color-option yellow" data-color="yellow"></div>
                    </div>
                </div>
                <div class="dialog-buttons">
                    <button id="cancel-project">Cancel</button>
                    <button id="add-project">Add Project</button>
                </div>
            </div>
        </div>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .project-dialog {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        }
        .project-dialog-content {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            width: 400px;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        }
        .project-dialog-form {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        .project-dialog-form label {
            display: block;
            margin-bottom: 4px;
        }
        .project-dialog-form input {
            width: 100%;
            padding: 6px;
            border-radius: 4px;
            border: 1px solid #ddd;
        }
        .date-inputs {
            display: flex;
            gap: 10px;
        }
        .date-inputs label {
            flex: 1;
        }
        .color-options {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 8px;
        }
        .color-option {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            cursor: pointer;
            border: 2px solid transparent;
        }
        .color-option.active {
            border-color: #888;
        }
        .color-option.blue { background-color: var(--blue9); }
        .color-option.green { background-color: var(--green9); }
        .color-option.gray { background-color: var(--gray9); }
        .color-option.red { background-color: var(--red9); }
        .color-option.pink { background-color: var(--pink9); }
        .color-option.purple { background-color: var(--purple9); }
        .color-option.teal { background-color: var(--teal9); }
        .color-option.orange { background-color: var(--orange9); }
        .color-option.yellow { background-color: var(--yellow9); }
        .dialog-buttons {
            display: flex;
            justify-content: flex-end;
            gap: 10px;
            margin-top: 12px;
        }
        .dialog-buttons button {
            padding: 6px 12px;
            border-radius: 4px;
            border: 1px solid #ddd;
            background-color: #f0f0f0;
            cursor: pointer;
        }
        #add-project {
            background-color: var(--blue9);
            color: white;
            border-color: var(--blue11);
        }
    `;
    
    document.body.appendChild(style);
    document.body.appendChild(dialog);
    
    // Set up color selector
    dialog.querySelectorAll('.color-option').forEach(option => {
        option.addEventListener('click', () => {
            dialog.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
        });
    });
    
    // Set up buttons
    dialog.querySelector('#cancel-project').addEventListener('click', () => {
        document.body.removeChild(dialog);
        document.body.removeChild(style);
    });
    
    dialog.querySelector('#add-project').addEventListener('click', () => {
        const title = dialog.querySelector('#project-title-input').value;
        const startDate = new Date(dialog.querySelector('#project-start-date').value);
        const endDate = new Date(dialog.querySelector('#project-end-date').value);
        const color = dialog.querySelector('.color-option.active').getAttribute('data-color');
        
        const project = {
            id: generateUniqueId(),
            title,
            startDate,
            endDate,
            color,
            tasks: []
        };
        
        saveProject(project);
        renderProject(project);
        
        document.body.removeChild(dialog);
        document.body.removeChild(style);
    });
}

// Format date for input field
function formatDateForInput(date) {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();
    
    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;
    
    return [year, month, day].join('-');
}

// Project management 
function addNewProject() {
    // Create a new project with default values
    const project = {
        id: generateUniqueId(),
        title: 'New Project',
        startDate: new Date(),
        endDate: new Date(new Date().setDate(new Date().getDate() + 14)), // 2 weeks duration
        color: 'blue',
        tasks: []
    };
    
    // Add to localStorage
    saveProject(project);
    
    // Render the new project
    renderProject(project);
}

function generateUniqueId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function saveProject(project) {
    // Get existing projects or initialize empty array
    let projects = JSON.parse(localStorage.getItem('timeline-projects') || '[]');
    
    // Add or update project
    const existingIndex = projects.findIndex(p => p.id === project.id);
    if (existingIndex >= 0) {
        projects[existingIndex] = project;
    } else {
        projects.push(project);
    }
    
    // Save back to localStorage
    localStorage.setItem('timeline-projects', JSON.stringify(projects));
}

// Calculate all project positions and handle overlaps
function recalculateProjectPositions() {
    const projects = document.querySelectorAll('.project-item');
    if (projects.length === 0) return;
    
    // Sort projects by their top position
    const sortedProjects = Array.from(projects).sort((a, b) => {
        return (parseInt(a.style.top) || 0) - (parseInt(b.style.top) || 0);
    });
    
    // Start with some padding from the top
    let currentTop = 20;
    
    // Position each project and ensure no overlaps
    sortedProjects.forEach(project => {
        // Set new top position
        project.style.top = `${currentTop}px`;
        
        // Move to next position based on this project's height
        const height = project.offsetHeight;
        currentTop += height + 20; // Add 20px spacing between projects
        
        // Update matching sidebar project
        const projectId = project.dataset.id;
        if (projectId) {
            const sidebarProject = document.querySelector(`.sidebar-project[data-id="${projectId}"]`);
            if (sidebarProject) {
                // Match the top position with the timeline project
                sidebarProject.style.marginTop = '0'; // Reset first
                if (sortedProjects.indexOf(project) === 0) {
                    // First project needs different handling
                    sidebarProject.style.marginTop = `${currentTop - height - 20 - 28}px`; // Adjust for sidebar project height
                } else {
                    sidebarProject.style.marginBottom = '20px'; // Consistent spacing
                }
            }
        }
    });
}

// Update rendering functions to call recalculateProjectPositions
function renderProject(project) {
    // Calculate position and width based on dates
    const timelineContainer = document.querySelector('.timeline-main');
    const projectsContainer = document.querySelector('.timeline-projects');
    const dayWidth = 24; // Width of each day in pixels
    
    // Make sure project dates are Date objects
    const startDate = project.startDate instanceof Date ? project.startDate : new Date(project.startDate);
    const endDate = project.endDate instanceof Date ? project.endDate : new Date(project.endDate);
    
    // Calculate duration in days
    const durationDays = Math.max(1, Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)));
    
    // Calculate position relative to the first day marker
    const firstDayDate = getFirstDayDate();
    const daysFromStart = Math.floor((startDate - firstDayDate) / (1000 * 60 * 60 * 24));
    
    // Create project element
    const projectElement = document.createElement('div');
    projectElement.className = `project-item project-${project.color}`;
    projectElement.id = `project-${project.id}`;
    projectElement.dataset.id = project.id;
    
    // Add resize handles
    const leftHandle = document.createElement('div');
    leftHandle.className = 'resize-handle left';
    projectElement.appendChild(leftHandle);
    
    const rightHandle = document.createElement('div');
    rightHandle.className = 'resize-handle right';
    projectElement.appendChild(rightHandle);
    
    // Set horizontal position and size
    projectElement.style.left = `${daysFromStart * dayWidth}px`;
    projectElement.style.width = `${durationDays * dayWidth}px`;
    
    // Set initial vertical position - will be recalculated later
    projectElement.style.top = `${getNextAvailablePosition()}px`;
    
    // Add date tooltip
    const startDateStr = startDate.toLocaleDateString();
    const endDateStr = endDate.toLocaleDateString();
    projectElement.title = `${project.title}: ${startDateStr} - ${endDateStr}`;
    
    // Create header for project
    const headerElement = document.createElement('div');
    headerElement.className = 'project-header';
    headerElement.innerHTML = `
        <div class="project-header-left">
            <div class="project-title" contenteditable="true">${project.title}</div>
            <div class="project-duration">${formatDuration(durationDays)}</div>
        </div>
    `;
    
    // Create tasks container
    const tasksContainer = document.createElement('div');
    tasksContainer.className = 'tasks-container';
    tasksContainer.id = `tasks-${project.id}`;
    
    // Add header and tasks container to project
    projectElement.appendChild(headerElement);
    projectElement.appendChild(tasksContainer);
    
    // Add to DOM
    projectsContainer.appendChild(projectElement);
    
    // Also add to sidebar
    renderSidebarProject(project);
    
    // Set up event listeners for this project
    setupProjectEventListeners(headerElement, project);
    
    // Recalculate all project positions to avoid overlaps
    setTimeout(() => {
        recalculateProjectPositions();
    }, 0);
    
    return projectElement;
}

// Helper function to get the first day in our timeline
function getFirstDayDate() {
    const today = new Date();
    // Start from beginning of current quarter
    const startDate = new Date(today.getFullYear(), Math.floor(today.getMonth() / 3) * 3, 1);
    startDate.setHours(0, 0, 0, 0);
    return startDate;
}

// Format duration as "X days"
function formatDuration(days) {
    return days === 1 ? '1 day' : `${days} days`;
}

// Find the next available vertical position with proper spacing
function getNextAvailablePosition() {
    const projects = document.querySelectorAll('.project-item');
    if (projects.length === 0) {
        return 20; // Start with some padding from the top
    }
    
    // Find the maximum bottom position of all projects
    let maxBottom = 0;
    projects.forEach(project => {
        const top = parseInt(project.style.top) || 0;
        const height = project.offsetHeight;
        const bottom = top + height;
        maxBottom = Math.max(maxBottom, bottom);
    });
    
    // Add some spacing between projects
    return maxBottom + 20; // 20px vertical spacing between projects
}

// Render project in sidebar
function renderSidebarProject(project) {
    const sidebar = document.querySelector('.timeline-sidebar');
    
    // Check if project already exists in sidebar
    const existingProject = document.querySelector(`.sidebar-project[data-id="${project.id}"]`);
    if (existingProject) {
        existingProject.textContent = project.title;
        return;
    }
    
    // Create new sidebar project
    const sidebarProject = document.createElement('div');
    sidebarProject.className = 'sidebar-project';
    sidebarProject.dataset.id = project.id;
    sidebarProject.textContent = project.title;
    
    // Add event listener to highlight corresponding project
    sidebarProject.addEventListener('click', () => {
        // Remove active class from all sidebar projects
        document.querySelectorAll('.sidebar-project').forEach(p => p.classList.remove('active'));
        
        // Add active class to this project
        sidebarProject.classList.add('active');
        
        // Scroll to project
        const projectElement = document.getElementById(`project-${project.id}`);
        if (projectElement) {
            projectElement.scrollIntoView({ behavior: 'smooth' });
        }
    });
    
    // Add to DOM
    sidebar.appendChild(sidebarProject);
    
    // Try to align with timeline project (delayed to ensure project has rendered)
    setTimeout(() => {
        const projectElement = document.getElementById(`project-${project.id}`);
        if (projectElement) {
            const projectTop = parseInt(projectElement.style.top) || 0;
            // Apply similar top position to sidebar item
            sidebarProject.style.marginTop = `${projectTop - 20}px`; // Adjust for container padding
        }
    }, 0);
}

// Set up event listeners for project interactions
function setupProjectEventListeners(headerElement, project) {
    // Get the parent project element
    const projectElement = document.getElementById(`project-${project.id}`);
    
    // Variables for drag operation
    let isDragging = false;
    let isResizing = false;
    let startX;
    let startLeft;
    let startWidth;
    let originalDates;
    let resizeHandle;
    
    // Make title editable
    const titleElement = headerElement.querySelector('.project-title');
    if (titleElement) {
        titleElement.addEventListener('input', () => {
            project.title = titleElement.textContent;
            saveProject(project);
            
            // Update sidebar project title
            const sidebarProject = document.querySelector(`.sidebar-project[data-id="${project.id}"]`);
            if (sidebarProject) {
                sidebarProject.textContent = project.title;
            }
        });
    }
    
    // Add resize start handler
    const leftHandle = projectElement.querySelector('.resize-handle.left');
    const rightHandle = projectElement.querySelector('.resize-handle.right');
    
    [leftHandle, rightHandle].forEach(handle => {
        handle.addEventListener('mousedown', (e) => {
            isResizing = true;
            startX = e.clientX;
            startLeft = parseInt(projectElement.style.left) || 0;
            startWidth = parseInt(projectElement.style.width) || 0;
            resizeHandle = handle.classList.contains('left') ? 'left' : 'right';
            
            originalDates = {
                start: new Date(project.startDate),
                end: new Date(project.endDate)
            };
            
            projectElement.classList.add('resizing');
            e.stopPropagation(); // Prevent drag start
            e.preventDefault();
        });
    });
    
    // Add drag start handler
    projectElement.addEventListener('mousedown', (e) => {
        // Only start drag if clicking on header or empty space (not on buttons, task items, or resize handles)
        if (e.target.closest('.task-item') || e.target.closest('button') || e.target.closest('.resize-handle')) {
            return;
        }
        
        isDragging = true;
        startX = e.clientX;
        startLeft = parseInt(projectElement.style.left) || 0;
        originalDates = {
            start: new Date(project.startDate),
            end: new Date(project.endDate)
        };
        
        projectElement.classList.add('dragging');
        e.preventDefault();
    });
    
    // Add drag/resize handler
    document.addEventListener('mousemove', (e) => {
        if (!isDragging && !isResizing) return;
        
        const dx = e.clientX - startX;
        const dayWidth = 24;
        
        if (isResizing) {
            let newLeft = startLeft;
            let newWidth = startWidth;
            
            if (resizeHandle === 'left') {
                // Snap the left position to the nearest grid line
                const rawNewLeft = startLeft + dx;
                newLeft = Math.round((rawNewLeft - 12) / dayWidth) * dayWidth + 12; // Adjust for grid line center
                newWidth = startWidth - (newLeft - startLeft);
            } else {
                // Snap the width to the nearest grid line
                const rawNewWidth = startWidth + dx;
                const totalWidth = Math.round((rawNewWidth + 12) / dayWidth) * dayWidth; // Calculate total width in day increments
                newWidth = totalWidth; // Set width to match day increments
            }
            
            // Ensure minimum width of one day
            newWidth = Math.max(dayWidth, newWidth);
            
            if (resizeHandle === 'left') {
                projectElement.style.left = `${newLeft}px`;
            }
            projectElement.style.width = `${newWidth}px`;
            
            // Calculate new dates
            const firstDayDate = getFirstDayDate();
            const daysFromStart = Math.floor((newLeft - 12) / dayWidth); // Subtract 12px offset
            const durationDays = Math.ceil(newWidth / dayWidth); // Calculate duration based on width
            
            const newStartDate = new Date(firstDayDate);
            newStartDate.setDate(firstDayDate.getDate() + daysFromStart);
            
            const newEndDate = new Date(newStartDate);
            newEndDate.setDate(newStartDate.getDate() + durationDays - 1);
            
            // Update tooltip and duration display
            projectElement.title = `${project.title}: ${newStartDate.toLocaleDateString()} - ${newEndDate.toLocaleDateString()}`;
            const durationElement = projectElement.querySelector('.project-duration');
            if (durationElement) {
                durationElement.textContent = formatDuration(durationDays);
            }
        } else if (isDragging) {
            // Snap the position to the nearest grid line
            const rawNewLeft = startLeft + dx;
            const newLeft = Math.round((rawNewLeft - 12) / dayWidth) * dayWidth + 12; // Adjust for grid line center
            projectElement.style.left = `${newLeft}px`;
            
            // Calculate date changes
            const daysDelta = Math.round((newLeft - startLeft) / dayWidth);
            
            // Calculate new dates
            const newStartDate = new Date(originalDates.start);
            newStartDate.setDate(originalDates.start.getDate() + daysDelta);
            
            const newEndDate = new Date(originalDates.end);
            newEndDate.setDate(originalDates.end.getDate() + daysDelta);
            
            // Update tooltip
            projectElement.title = `${project.title}: ${newStartDate.toLocaleDateString()} - ${newEndDate.toLocaleDateString()}`;
            
            // Update duration display
            const durationElement = projectElement.querySelector('.project-duration');
            if (durationElement) {
                const durationDays = Math.ceil((newEndDate - newStartDate) / (1000 * 60 * 60 * 24));
                durationElement.textContent = formatDuration(durationDays);
            }
        }
    });
    
    // Add drag/resize end handler
    document.addEventListener('mouseup', (e) => {
        if (!isDragging && !isResizing) return;
        
        const dx = e.clientX - startX;
        const dayWidth = 24;
        
        if (isResizing) {
            let newLeft = startLeft;
            let newWidth = startWidth;
            
            if (resizeHandle === 'left') {
                // Snap the left position to the nearest grid line
                const rawNewLeft = startLeft + dx;
                newLeft = Math.round((rawNewLeft - 12) / dayWidth) * dayWidth + 12; // Adjust for grid line center
                newWidth = startWidth - (newLeft - startLeft);
            } else {
                // Snap the width to the nearest grid line
                const rawNewWidth = startWidth + dx;
                const totalWidth = Math.round((rawNewWidth + 12) / dayWidth) * dayWidth; // Calculate total width in day increments
                newWidth = totalWidth; // Set width to match day increments
            }
            
            // Ensure minimum width of one day
            newWidth = Math.max(dayWidth, newWidth);
            
            // Calculate new dates
            const firstDayDate = getFirstDayDate();
            const daysFromStart = Math.floor((newLeft - 12) / dayWidth); // Subtract 12px offset
            const durationDays = Math.ceil(newWidth / dayWidth); // Calculate duration based on width
            
            const newStartDate = new Date(firstDayDate);
            newStartDate.setDate(firstDayDate.getDate() + daysFromStart);
            
            const newEndDate = new Date(newStartDate);
            newEndDate.setDate(newStartDate.getDate() + durationDays - 1);
            
            // Update project data
            project.startDate = newStartDate;
            project.endDate = newEndDate;
            
            projectElement.classList.remove('resizing');
        } else if (isDragging) {
            // Snap the position to the nearest grid line
            const rawNewLeft = startLeft + dx;
            const newLeft = Math.round((rawNewLeft - 12) / dayWidth) * dayWidth + 12; // Adjust for grid line center
            
            // Calculate final date changes
            const daysDelta = Math.round((newLeft - startLeft) / dayWidth);
            
            // Update project dates
            const newStartDate = new Date(originalDates.start);
            newStartDate.setDate(originalDates.start.getDate() + daysDelta);
            
            const newEndDate = new Date(originalDates.end);
            newEndDate.setDate(originalDates.end.getDate() + daysDelta);
            
            // Update project data
            project.startDate = newStartDate;
            project.endDate = newEndDate;
            
            projectElement.classList.remove('dragging');
        }
        
        isDragging = false;
        isResizing = false;
        
        // Save changes
        saveProject(project);
    });
}

// Render a task
function renderTask(task, parentProject) {
    // Make sure the task has necessary properties
    if (!task.id || !task.startDate || !task.endDate) {
        console.error('Invalid task data:', task);
        return;
    }
    
    // Convert string dates to Date objects if needed
    const startDate = task.startDate instanceof Date ? task.startDate : new Date(task.startDate);
    const endDate = task.endDate instanceof Date ? task.endDate : new Date(task.endDate);
    
    // Calculate duration in days
    const durationDays = Math.max(1, Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)));
    
    // Get parent project's tasks container
    const tasksContainer = document.getElementById(`tasks-${parentProject.id}`);
    if (!tasksContainer) {
        console.error('Parent project tasks container not found for task:', task);
        return;
    }
    
    // Create task element
    const taskElement = document.createElement('div');
    taskElement.className = `task-item ${task.status || 'not-started'}`;
    taskElement.id = `task-${task.id}`;
    taskElement.dataset.id = task.id;
    taskElement.dataset.projectId = parentProject.id;
    
    // Create task content
    taskElement.innerHTML = `
        <div class="task-title" contenteditable="true">${task.title}</div>
        <div class="task-duration">${formatDuration(durationDays)}</div>
        <div class="task-actions">
            <button class="task-action-button edit-task-button" title="Edit">
                <i class="ph-bold ph-pencil"></i>
            </button>
            <button class="task-action-button change-status-button" title="Change Status">
                <i class="ph-bold ph-clock"></i>
            </button>
            <button class="task-action-button delete-task-button" title="Delete">
                <i class="ph-bold ph-trash"></i>
            </button>
        </div>
    `;
    
    // Add to tasks container
    tasksContainer.appendChild(taskElement);
    
    // Set up event listeners
    setupTaskEventListeners(taskElement, task, parentProject);
    
    // Adjust parent project height if needed
    updateProjectHeight(parentProject.id);
    
    // Recalculate all project positions since we changed heights
    setTimeout(() => {
        recalculateProjectPositions();
    }, 0);
    
    return taskElement;
}

// Set up event listeners for task interactions
function setupTaskEventListeners(taskElement, task, parentProject) {
    // Make title editable
    const titleElement = taskElement.querySelector('.task-title');
    titleElement.addEventListener('blur', () => {
        // Update task title
        task.title = titleElement.textContent;
        updateTask(task, parentProject);
    });
    
    titleElement.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            titleElement.blur();
        }
    });
    
    // Set up delete button
    const deleteButton = taskElement.querySelector('.delete-task-button');
    deleteButton.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteTask(task.id, parentProject.id);
    });
    
    // Set up status change button
    const statusButton = taskElement.querySelector('.change-status-button');
    statusButton.addEventListener('click', (e) => {
        e.stopPropagation();
        showChangeStatusDialog(task, parentProject);
    });
    
    // Set up edit button
    const editButton = taskElement.querySelector('.edit-task-button');
    editButton.addEventListener('click', (e) => {
        e.stopPropagation();
        showEditTaskDialog(task, parentProject);
    });
}

// Show dialog to change task status
function showChangeStatusDialog(task, parentProject) {
    const statuses = [
        { value: 'not-started', label: 'Not Started' },
        { value: 'in-progress', label: 'In Progress' },
        { value: 'completed', label: 'Completed' },
        { value: 'delayed', label: 'Delayed' }
    ];
    
    // Create a simple dialog
    const dialog = document.createElement('div');
    dialog.className = 'task-dialog';
    dialog.innerHTML = `
        <div class="task-dialog-content">
            <h3>Change Task Status</h3>
            <div class="task-dialog-form">
                <div class="status-options">
                    ${statuses.map(status => `
                        <div class="status-option ${status.value === task.status ? 'active' : ''}">
                            <input type="radio" name="task-status" id="status-${status.value}" 
                                value="${status.value}" ${status.value === task.status ? 'checked' : ''}>
                            <label for="status-${status.value}">${status.label}</label>
                        </div>
                    `).join('')}
                </div>
                <div class="task-dialog-buttons">
                    <button class="cancel-button">Cancel</button>
                    <button class="save-button">Save</button>
                </div>
            </div>
        </div>
    `;
    
    // Add dialog to DOM
    document.body.appendChild(dialog);
    
    // Set up event listeners
    const cancelButton = dialog.querySelector('.cancel-button');
    const saveButton = dialog.querySelector('.save-button');
    
    cancelButton.addEventListener('click', () => {
        dialog.remove();
    });
    
    saveButton.addEventListener('click', () => {
        const selectedStatus = dialog.querySelector('input[name="task-status"]:checked').value;
        
        // Update task status
        task.status = selectedStatus;
        updateTask(task, parentProject);
        
        // Update task element
        const taskElement = document.getElementById(`task-${task.id}`);
        if (taskElement) {
            // Remove all status classes
            taskElement.classList.remove('not-started', 'in-progress', 'completed', 'delayed');
            // Add new status class
            taskElement.classList.add(selectedStatus);
        }
        
        dialog.remove();
    });
}

// Delete a project
function deleteProject(projectId) {
    // Remove from DOM
    const projectElement = document.getElementById(`project-${projectId}`);
    if (projectElement) {
        projectElement.remove();
    }
    
    // Remove from sidebar
    const sidebarProject = document.querySelector(`.sidebar-project[data-id="${projectId}"]`);
    if (sidebarProject) {
        sidebarProject.remove();
    }
    
    // Remove from localStorage
    let projects = JSON.parse(localStorage.getItem('timeline-projects') || '[]');
    projects = projects.filter(p => p.id !== projectId);
    localStorage.setItem('timeline-projects', JSON.stringify(projects));
    
    // Recalculate positions
    setTimeout(() => {
        recalculateProjectPositions();
    }, 0);
}

// Add a new task to a project
function addNewTask(project) {
    // Create a new task
    const task = {
        id: generateUniqueId(),
        title: 'New Task',
        startDate: new Date(project.startDate),
        endDate: new Date(new Date(project.startDate).setDate(new Date(project.startDate).getDate() + 3)), // 3 days duration
        status: 'not-started'
    };
    
    // Add to project
    if (!project.tasks) {
        project.tasks = [];
    }
    project.tasks.push(task);
    
    // Save project
    saveProject(project);
    
    // Render task
    renderTask(task, project);
}

// Load and render all projects from localStorage
function loadProjects() {
    // Get existing projects from localStorage
    let projects = JSON.parse(localStorage.getItem('timeline-projects') || '[]');
    
    // Clear existing projects UI
    document.querySelector('.timeline-projects').innerHTML = '';
    document.querySelector('.timeline-sidebar').innerHTML = '';
    
    // Process and render each project
    projects.forEach(project => {
        // Convert string dates back to Date objects
        if (typeof project.startDate === 'string') {
            project.startDate = new Date(project.startDate);
        }
        if (typeof project.endDate === 'string') {
            project.endDate = new Date(project.endDate);
        }
        
        // Process tasks if any
        if (project.tasks && Array.isArray(project.tasks)) {
            project.tasks.forEach(task => {
                // Convert task dates too
                if (typeof task.startDate === 'string') {
                    task.startDate = new Date(task.startDate);
                }
                if (typeof task.endDate === 'string') {
                    task.endDate = new Date(task.endDate);
                }
            });
        } else {
            // Initialize tasks array if not present
            project.tasks = [];
        }
        
        // Render the project
        renderProject(project);
        
        // Render its tasks
        if (project.tasks && project.tasks.length > 0) {
            project.tasks.forEach(task => renderTask(task, project));
        }
    });
    
    // If no projects, create a sample one
    if (projects.length === 0) {
        const startDate = new Date();
        startDate.setDate(startDate.getDate() + 5); // Start 5 days from now
        
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 14); // 2 weeks duration
        
        // Create a sample task
        const sampleTask = {
            id: generateUniqueId(),
            title: 'Sample Task',
            startDate: new Date(startDate),
            endDate: new Date(new Date(startDate).setDate(startDate.getDate() + 5)),
            status: 'not-started'
        };
        
        const sampleProject = {
            id: generateUniqueId(),
            title: 'Demo Project',
            startDate: startDate,
            endDate: endDate,
            color: 'blue',
            tasks: [sampleTask]
        };
        
        saveProject(sampleProject);
        renderProject(sampleProject);
        renderTask(sampleTask, sampleProject);
    }
}

// Function to ensure the timeline has proper width to show all quarters/months
function ensureTimelineWidth() {
    const timelineMain = document.querySelector('.timeline-main');
    const dayMarkers = document.querySelectorAll('.day-marker');
    
    if (dayMarkers.length > 0) {
        // Calculate total width based on number of days
        const totalWidthNeeded = dayMarkers.length * 24; // 24px per day
        
        // Set width on timeline grid and projects container
        const elementsToSet = [
            '.timeline-grid-lines',
            '.timeline-projects'
        ];
        
        elementsToSet.forEach(selector => {
            const element = document.querySelector(selector);
            if (element) {
                element.style.width = `${totalWidthNeeded}px`;
                console.log(`Set width of ${selector} to ${totalWidthNeeded}px`);
            }
        });
        
        // Set width on scale wrappers
        const wrappers = document.querySelectorAll('.scale-wrapper');
        wrappers.forEach(wrapper => {
            wrapper.style.width = `${totalWidthNeeded}px`;
            console.log(`Set width of scale wrapper to ${totalWidthNeeded}px`);
        });
        
        // Scroll to today or closest visible date
        setTimeout(() => {
            scrollToRelevantDate();
        }, 100); // Small delay to ensure rendering is complete
    }
}

// Scroll to today or project if available
function scrollToRelevantDate() {
    const timelineMain = document.querySelector('.timeline-main');
    const today = new Date();
    
    // Try to find today's marker using the 'today' class
    const todayMarkers = document.querySelectorAll('.day-marker.today');
    
    if (todayMarkers.length > 0) {
        // Scroll to today, centered in view
        const todayMarker = todayMarkers[0];
        const scrollOffset = todayMarker.offsetLeft - (timelineMain.clientWidth / 2);
        timelineMain.scrollLeft = Math.max(0, scrollOffset);
        console.log('Scrolled to today marker');
    } else {
        // Fallback: try to find a day marker with today's date
        const dayMarkers = document.querySelectorAll('.day-marker');
        const todayDate = today.getDate();
        
        for (let i = 0; i < dayMarkers.length; i++) {
            if (parseInt(dayMarkers[i].textContent) === todayDate && 
                !dayMarkers[i].classList.contains('weekend')) {
                const scrollOffset = dayMarkers[i].offsetLeft - (timelineMain.clientWidth / 2);
                timelineMain.scrollLeft = Math.max(0, scrollOffset);
                console.log('Scrolled to day with today\'s date');
                return;
            }
        }
        
        // If today not visible, scroll to first project or start of timeline
        const projects = document.querySelectorAll('.project-item');
        if (projects.length > 0) {
            const firstProject = projects[0];
            timelineMain.scrollLeft = Math.max(0, firstProject.offsetLeft - 100);
            console.log('Scrolled to first project');
        } else {
            // Just scroll to beginning
            timelineMain.scrollLeft = 0;
            console.log('Scrolled to beginning of timeline');
        }
    }
}

// Show dialog to edit task details
function showEditTaskDialog(task, parentProject) {
    // Create a simple dialog
    const dialog = document.createElement('div');
    dialog.className = 'task-dialog';
    
    // Format dates for input fields
    const startDate = task.startDate instanceof Date ? task.startDate : new Date(task.startDate);
    const endDate = task.endDate instanceof Date ? task.endDate : new Date(task.endDate);
    
    dialog.innerHTML = `
        <div class="task-dialog-content">
            <h3>Edit Task</h3>
            <div class="task-dialog-form">
                <label>
                    Title:
                    <input type="text" id="task-title-input" value="${task.title}">
                </label>
                <div class="date-inputs">
                    <label>
                        Start Date:
                        <input type="date" id="task-start-date" value="${formatDateForInput(startDate)}">
                    </label>
                    <label>
                        End Date:
                        <input type="date" id="task-end-date" value="${formatDateForInput(endDate)}">
                    </label>
                </div>
                <div class="status-select">
                    <label>
                        Status:
                        <select id="task-status-select">
                            <option value="not-started" ${task.status === 'not-started' ? 'selected' : ''}>Not Started</option>
                            <option value="in-progress" ${task.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                            <option value="completed" ${task.status === 'completed' ? 'selected' : ''}>Completed</option>
                            <option value="delayed" ${task.status === 'delayed' ? 'selected' : ''}>Delayed</option>
                        </select>
                    </label>
                </div>
                <div class="task-dialog-buttons">
                    <button class="cancel-button">Cancel</button>
                    <button class="save-button">Save</button>
                </div>
            </div>
        </div>
    `;
    
    // Add dialog to DOM
    document.body.appendChild(dialog);
    
    // Set up event listeners
    const cancelButton = dialog.querySelector('.cancel-button');
    const saveButton = dialog.querySelector('.save-button');
    
    cancelButton.addEventListener('click', () => {
        dialog.remove();
    });
    
    saveButton.addEventListener('click', () => {
        const newTitle = dialog.querySelector('#task-title-input').value;
        const newStartDate = new Date(dialog.querySelector('#task-start-date').value);
        const newEndDate = new Date(dialog.querySelector('#task-end-date').value);
        const newStatus = dialog.querySelector('#task-status-select').value;
        
        // Validate dates
        if (newEndDate < newStartDate) {
            alert('End date cannot be before start date');
            return;
        }
        
        // Update task object
        task.title = newTitle;
        task.startDate = newStartDate;
        task.endDate = newEndDate;
        task.status = newStatus;
        
        // Update in parent project and save
        updateTask(task, parentProject);
        
        // Remove the task element and re-render it
        const taskElement = document.getElementById(`task-${task.id}`);
        if (taskElement) {
            taskElement.remove();
        }
        renderTask(task, parentProject);
        
        dialog.remove();
    });
}

// Update a task within a project
function updateTask(task, parentProject) {
    // Find the task in the project
    const taskIndex = parentProject.tasks.findIndex(t => t.id === task.id);
    
    if (taskIndex >= 0) {
        // Update the task
        parentProject.tasks[taskIndex] = task;
        
        // Save the project
        saveProject(parentProject);
    } else {
        console.error('Task not found in parent project:', task);
    }
}

// Delete a task from a project
function deleteTask(taskId, projectId) {
    // Get the project
    let projects = JSON.parse(localStorage.getItem('timeline-projects') || '[]');
    const projectIndex = projects.findIndex(p => p.id === projectId);
    
    if (projectIndex >= 0) {
        const project = projects[projectIndex];
        
        // Remove the task from the project
        if (project.tasks) {
            project.tasks = project.tasks.filter(t => t.id !== taskId);
            
            // Save projects back to localStorage
            localStorage.setItem('timeline-projects', JSON.stringify(projects));
        }
        
        // Remove task element from DOM
        const taskElement = document.getElementById(`task-${taskId}`);
        if (taskElement) {
            taskElement.remove();
            
            // Update project height
            updateProjectHeight(projectId);
            
            // Recalculate project positions
            setTimeout(() => {
                recalculateProjectPositions();
            }, 0);
        }
    }
}

// Add CSS for task dialogs
document.addEventListener('DOMContentLoaded', () => {
    const styleElement = document.createElement('style');
    styleElement.textContent = `
        .task-dialog {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        }
        
        .task-dialog-content {
            background-color: white;
            border-radius: 8px;
            padding: 20px;
            min-width: 300px;
            max-width: 400px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .task-dialog h3 {
            margin-top: 0;
            margin-bottom: 16px;
            font-size: 18px;
        }
        
        .task-dialog-form {
            display: flex;
            flex-direction: column;
            gap: 12px;
        }
        
        .task-dialog-form label {
            display: block;
            margin-bottom: 6px;
        }
        
        .task-dialog-form input[type="text"],
        .task-dialog-form input[type="date"],
        .task-dialog-form select {
            width: 100%;
            padding: 8px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-size: 14px;
        }
        
        .date-inputs {
            display: flex;
            gap: 10px;
        }
        
        .date-inputs label {
            flex: 1;
        }
        
        .task-dialog-buttons {
            display: flex;
            justify-content: flex-end;
            gap: 10px;
            margin-top: 16px;
        }
        
        .task-dialog-buttons button {
            padding: 6px 12px;
            border-radius: 4px;
            border: none;
            cursor: pointer;
            font-size: 14px;
        }
        
        .cancel-button {
            background-color: #f1f1f1;
            color: #333;
        }
        
        .save-button {
            background-color: #3498db;
            color: white;
        }
        
        .status-options {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }
        
        .status-option {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 10px;
            border-radius: 4px;
        }
        
        .status-option.active {
            background-color: rgba(0, 0, 0, 0.05);
        }
    `;
    
    document.head.appendChild(styleElement);
});

// Update the height of a project to fit all its tasks
function updateProjectHeight(projectId) {
    // We no longer need to set a minimum height
    // The project will naturally size based on its content
    return;
}

function createTodayMarker() {
    const timelineMain = document.querySelector('.timeline-main');
    const projectsContainer = document.querySelector('.timeline-projects');
    
    // Create the marker element
    const todayMarker = document.createElement('div');
    todayMarker.className = 'timeline-today-marker';
    todayMarker.id = 'timeline-today-marker';
    
    // Insert before the projects container so it's below projects
    timelineMain.insertBefore(todayMarker, projectsContainer);
    
    // Set initial position
    updateTodayMarkerPosition();
}

function updateTodayMarkerPosition() {
    const todayMarker = document.getElementById('timeline-today-marker');
    if (!todayMarker) return;
    
    const firstDayDate = getFirstDayDate();
    const today = new Date();
    
    // Reset hours to ensure accurate day calculation
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    startOfToday.setHours(0, 0, 0, 0);
    
    const startOfFirstDay = new Date(firstDayDate);
    startOfFirstDay.setHours(0, 0, 0, 0);
    
    // Calculate days since first day
    const daysSinceStart = Math.floor((startOfToday - startOfFirstDay) / (1000 * 60 * 60 * 24));
    
    // Calculate position (24px per day) plus sidebar width, centered in the day column
    const position = (daysSinceStart * 24) + 200 + 12; // Add 12px to center in the day column
    
    // Update marker position
    todayMarker.style.left = `${position}px`;
    
    // For debugging
    console.log('Today marker calculation:');
    console.log('First day:', startOfFirstDay.toLocaleDateString());
    console.log('Today:', startOfToday.toLocaleDateString());
    console.log('Days since start:', daysSinceStart);
    console.log('Position:', position);
}

function scrollToToday() {
    const todayMarker = document.getElementById('timeline-today-marker');
    if (!todayMarker) return;
    
    const timelineMain = document.querySelector('.timeline-main');
    if (!timelineMain) return;
    
    // Get the position of today's marker
    const markerLeft = parseInt(todayMarker.style.left);
    
    // Calculate the center position of the viewport
    const viewportWidth = timelineMain.clientWidth;
    const centerOffset = viewportWidth / 2;
    
    // Calculate the scroll position, accounting for the sidebar width
    const scrollPosition = Math.max(0, markerLeft - centerOffset);
    
    // Scroll to the calculated position
    timelineMain.scrollLeft = scrollPosition;
    
    console.log('Scrolled to today marker at position:', scrollPosition);
} 