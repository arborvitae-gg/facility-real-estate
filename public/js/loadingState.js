function showLoading(container, message = 'Loading...') {
    if (!container) return;

    container.innerHTML = `
        <td colspan="12" class="text-center py-4">
            <div class="d-flex justify-content-center align-items-center">
                <div class="spinner-border me-2" role="status">
                    <span class="visually-hidden">Loading...</span>
                </div>
                ${message}
            </div>
        </td>
    `;
}

function stopLoading(container, message = 'Error loading') {
    if (!container) return;

    if (message) {
        container.innerHTML = `
            <td colspan="12" class="text-center py-4">
                <div class="d-flex justify-content-center align-items-center">
                    ${message}
                </div>
            </td>
        `;
    } else {
        container.innerHTML = '';
    }
    
}