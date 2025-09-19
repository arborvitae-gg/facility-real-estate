function showView(viewName) {
    Object.values(views).forEach(view => view.classList.remove('active'));
    if (views[viewName]) {
            views[viewName].classList.add('active');
    }
}

async function backToDashboard() {
    showView('dashboard');
}

function showLoading(container, message = 'Loading...') {
    container.innerHTML = `
        <tr>
            <td colspan="12" class="text-center py-4">
                <div class="d-flex justify-content-center align-items-center">
                    <div class="spinner-border me-2" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </div>
                    ${message}
                </div>
            </td>
        </tr>
    `;
}

function stopLoading(container, message = 'Error loading') {
    container.innerHTML = `
        <tr>
            <td colspan="12" class="text-center py-4">
                <div class="d-flex justify-content-center align-items-center">
                    ${message}
                </div>
            </td>
        </tr>
    `;
}