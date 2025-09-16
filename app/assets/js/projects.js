import i18next from './i18n.js';

async function loadProjects() {
    try {
        const response = await fetch('./assets/data/projects.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const projects = await response.json();
        renderProjects(projects);

        // Re-render on language change
        i18next.on('languageChanged', () => {
            renderProjects(projects);
        });

    } catch (error) {
        console.error("Could not load projects:", error);
        const grid = document.getElementById('projects-grid');
        grid.innerHTML = '<p class="text-center text-danger">Failed to load projects.</p>';
    }
}

function renderProjects(projects) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const currentLang = i18next.language.startsWith('ar') ? 'ar' : 'en';

    projects.forEach(project => {
        const tagsHtml = project.tags.map(tag => `<span class="badge bg-secondary me-1">${tag}</span>`).join(' ');

        const card = `
            <div class="col-lg-4 col-md-6">
                <div class="card h-100 shadow-sm rounded-4 overflow-hidden project-card">
                    <img src="${project.image}" class="card-img-top" alt="${project.title[currentLang]}">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${project.title[currentLang]}</h5>
                        <div class="card-tags mb-2">
                            ${tagsHtml}
                        </div>
                        <p class="card-text text-muted">${project.description[currentLang]}</p>
                        <div class="mt-auto d-flex justify-content-between">
                            <a href="${project.url}" class="btn btn-primary rounded-pill px-4" data-i18n="projectUseBtn">${i18next.t('projectUseBtn')}</a>
                            <a href="project-details.html?id=${project.id}" class="btn btn-outline-secondary rounded-pill px-4" data-i18n="projectDetailsBtn">${i18next.t('projectDetailsBtn')}</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

document.addEventListener('DOMContentLoaded', loadProjects);

