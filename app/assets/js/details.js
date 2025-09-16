import i18next from './i18n.js';

async function loadProjectDetails() {
    const params = new URLSearchParams(window.location.search);
    const projectId = params.get('id');
    const container = document.getElementById('project-details-container');

    if (!projectId) {
        container.innerHTML = '<p class="text-center text-danger">Project ID is missing.</p>';
        return;
    }

    try {
        const response = await fetch('./assets/data/projects.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const projects = await response.json();
        const project = projects.find(p => p.id === projectId);

        if (!project) {
            container.innerHTML = '<p class="text-center text-danger">Project not found.</p>';
            return;
        }

        renderProjectDetails(project);
        
        // Re-render on language change
        i18next.on('languageChanged', () => {
            renderProjectDetails(project);
        });

    } catch (error) {
        console.error("Could not load project details:", error);
        container.innerHTML = '<p class="text-center text-danger">Failed to load project details.</p>';
    }
}

function renderProjectDetails(project) {
    const container = document.getElementById('project-details-container');
    const currentLang = i18next.language.startsWith('ar') ? 'ar' : 'en';

    const tagsHtml = project.tags.map(tag => `<span class="badge bg-secondary me-1">${tag}</span>`).join(' ');

    container.innerHTML = `
        <div class="row g-5">
            <div class="col-lg-8">
                <h2 class="fw-bold mb-3" data-i18n="livePreview">${i18next.t('livePreview')}</h2>
                <iframe src="${project.url}" class="preview-iframe shadow-lg" title="${project.title[currentLang]} Preview"></iframe>
            </div>
            <div class="col-lg-4">
                <h1 class="fw-bolder mb-3">${project.title[currentLang]}</h1>
                
                <h5 class="fw-bold mt-4" data-i18n="description">${i18next.t('description')}</h5>
                <p class="text-muted">${project.description[currentLang]}</p>

                <h5 class="fw-bold mt-4" data-i18n="tags">${i18next.t('tags')}</h5>
                <div class="mb-4">
                    ${tagsHtml}
                </div>
                
                <div class="d-grid gap-2">
                    <a href="${project.url}" class="btn btn-primary btn-lg rounded-pill" data-i18n="useTool">${i18next.t('useTool')}</a>
                    <a href="projects.html" class="btn btn-outline-secondary rounded-pill" data-i18n="goBack">${i18next.t('goBack')}</a>
                </div>
            </div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', loadProjectDetails);

