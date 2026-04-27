document.addEventListener('DOMContentLoaded', () => {
    
    // Setup Navigation active states
    const navItems = document.querySelectorAll('nav li');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active from all
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add to clicked
            item.classList.add('active');
            
            // For a complete app, we would switch the view here
            // e.g. hiding dashboard and showing evidence vault
            const viewName = item.querySelector('a').getAttribute('data-view');
            if (viewName !== 'dashboard') {
                showToast(`Navigating to ${viewName.charAt(0).toUpperCase() + viewName.slice(1)} module...`);
            }
        });
    });

    // Alert Dismissal
    const dismissButtons = document.querySelectorAll('.dismiss-alert');
    dismissButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const alertItem = e.target.closest('.alert-item');
            
            // Animate out
            alertItem.style.transition = 'all 0.3s ease';
            alertItem.style.transform = 'translateX(50px)';
            alertItem.style.opacity = '0';
            
            setTimeout(() => {
                alertItem.remove();
                
                // Update badge count
                const badge = document.querySelector('.badge');
                let count = parseInt(badge.textContent);
                if (count > 0) {
                    count--;
                    badge.textContent = count;
                    if (count === 0) badge.style.display = 'none';
                }
            }, 300);
        });
    });

    // Tool Launch Simulation
    const launchButtons = document.querySelectorAll('.launch-tool');
    launchButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const toolCard = e.target.closest('.tool-card');
            const toolName = toolCard.querySelector('h3').textContent;
            
            const originalText = btn.textContent;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Initializing...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                showToast(`${toolName} environment provisioned and launched.`, 'success');
            }, 1500);
        });
    });

    // File Upload Simulation
    const uploadBtn = document.querySelector('.storage-widget .btn-secondary');
    uploadBtn.addEventListener('click', () => {
        showToast('Opening secure upload channel...', 'info');
    });

    // Toast Notification System
    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        let icon = 'fa-info-circle';
        if (type === 'success') icon = 'fa-check-circle';
        
        toast.innerHTML = `
            <i class="fa-solid ${icon}"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s forwards';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }
});
