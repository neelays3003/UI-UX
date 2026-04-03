// ════════════════════════════════════════
// GLOBAL EVENT HANDLERS
// ════════════════════════════════════════

let tt;

function switchTab(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + name).classList.add('active');
    document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
    const top = document.querySelector('.tab-btn[data-tab="' + name + '"]');
    if (top) top.classList.add('active');
    document.querySelectorAll('.bn-item').forEach(t => t.classList.remove('active'));
    const bn = document.querySelector('.bn-item[data-tab="' + name + '"]');
    if (bn) bn.classList.add('active');
    window.scrollTo(0, 0);
}

function setChip(el, label) {
    el.closest('.filter-chips').querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    el.classList.add('active');
    showToast('Showing: ' + label);
}

function filterDepts(q) {
    document.querySelectorAll('.dept-card').forEach(c => {
        c.style.display = c.querySelector('.dept-name').textContent.toLowerCase().includes(q.toLowerCase()) ? '' : 'none';
    });
}

function showToast(msg) {
    const t = document.getElementById('toast');
    clearTimeout(tt);
    t.textContent = msg;
    t.style.opacity = '1';
    t.style.transform = 'translateX(-50%) translateY(0)';
    tt = setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(10px)'; }, 2200);
}

// ════════════════════════════════════════
// EVENT DELEGATION & INITIALIZATION
// ════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    // Tab navigation - top tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            switchTab(this.getAttribute('data-tab'));
        });
    });

    // Bottom navigation tabs
    document.querySelectorAll('.bn-item').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            switchTab(this.getAttribute('data-tab'));
        });
    });

    // Nav icon button
    document.querySelector('.nav-icon-btn')?.addEventListener('click', () => {
        switchTab('alerts');
    });

    // Nav avatar
    document.querySelector('.nav-avatar')?.addEventListener('click', () => {
        showToast('Profile opened');
    });

    // Hero token box
    document.querySelector('.hero-token-box')?.addEventListener('click', () => {
        switchTab('queue');
    });

    // Hero action buttons
    document.querySelectorAll('.hero-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const text = this.textContent.trim();
            if (text.includes('Notify')) {
                showToast('You will be notified when 2nd in line!');
            } else if (text.includes('Navigate')) {
                switchTab('map');
            } else if (text.includes('Ticket')) {
                showToast('Digital ticket opened');
            }
        });
    });

    // Stat boxes
    document.querySelectorAll('.stat-box').forEach(box => {
        box.addEventListener('click', function() {
            const text = this.textContent.trim();
            if (text.includes('Average')) {
                showToast('Average: 18 min per patient');
            } else if (text.includes('Ahead')) {
                switchTab('queue');
            } else {
                switchTab('queue');
            }
        });
    });

    // Queue progress card
    document.querySelector('.qp-card')?.addEventListener('click', () => {
        switchTab('queue');
    });

    // Quick buttons
    document.querySelectorAll('.quick-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const icon = this.querySelector('.quick-btn-icon').textContent.trim();
            if (icon === '🎟') switchTab('queue');
            else if (icon === '🗺') switchTab('map');
            else if (icon === '📋') switchTab('history');
            else if (icon === '💬') showToast('Support chat opening...');
        });
    });

    // Schedule view link
    document.querySelectorAll('.link').forEach(link => {
        link.addEventListener('click', function(e) {
            const text = this.textContent.trim();
            if (text.includes('Schedule')) showToast('Full schedule view');
            else if (text.includes('Sanctuary')) switchTab('alerts');
            else if (text.includes('Map')) switchTab('map');
            else if (text.includes('facilities')) showToast('All facilities');
        });
    });

    // Schedule items
    document.querySelectorAll('.sched-item').forEach(item => {
        item.addEventListener('click', function() {
            const deptName = this.querySelector('[style*="font-weight:600"]')?.textContent || '';
            const location = this.querySelector('[style*="12px"]')?.textContent || '';
            showToast(deptName + ' — ' + location);
        });
    });

    // Alert banners
    document.querySelectorAll('.alert-banner').forEach(banner => {
        banner.addEventListener('click', function() {
            const title = this.querySelector('.alert-title')?.textContent || '';
            if (title.includes('Results')) showToast('Viewing MRI results...');
            else if (title.includes('Safety')) showToast('Safety protocol info');
        });
    });

    // Live navigation section
    const liveNavSection = document.querySelector('.live-nav-section');
    if (liveNavSection) {
        liveNavSection.addEventListener('click', function(e) {
            if (!e.target.classList.contains('btn')) {
                showToast('Live navigation starting...');
            }
        });
        liveNavSection.addEventListener('mouseenter', function() {
            this.style.opacity = '0.9';
        });
        liveNavSection.addEventListener('mouseleave', function() {
            this.style.opacity = '1';
        });

        liveNavSection.querySelector('.live-nav-btn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            showToast('Navigation started!');
        });
    }

    // Queue screen buttons
    document.querySelectorAll('.queue-btn-row .btn').forEach((btn, idx) => {
        btn.addEventListener('click', function() {
            if (idx === 0) showToast('You will be notified when 2nd in line!');
            else if (idx === 1) showToast('Digital ticket opened');
        });
    });

    document.querySelector('.btn-secondary.btn-full')?.addEventListener('click', () => {
        switchTab('map');
    });

    // Queue rows
    document.querySelectorAll('.card .row').forEach(row => {
        row.addEventListener('click', function(e) {
            if (e.target.classList.contains('btn')) return;
            const title = this.querySelector('.row-title')?.textContent || '';
            const sub = this.querySelector('.row-sub')?.textContent || '';
            
            if (title === 'View Live Queue Status') showToast('Queue live status refreshed');
            else if (title === 'Save to Wallet') showToast('Token saved to wallet!');
            else if (title === 'Set Reminder') showToast('Reminder set — you\'ll be alerted!');
            else if (title === 'Cancel Token') {
                if (confirm('Cancel your token H-32?')) showToast('Token cancelled.');
            }
            else if (title.includes('Pharmacy')) showToast('Navigating to Pharmacy...');
            else if (title.includes('Cafeteria')) showToast('Navigating to Cafeteria...');
            else if (title.includes('Restrooms')) showToast('Navigating to Restrooms...');
            else if (title === 'Token Calls') return;
            else if (title === 'Wait Time Updates') return;
            else if (title === 'General Announcements') return;
            else if (title === 'Alert Sound') showToast('Sound selector opened');
            else if (title === 'Quiet Hours') showToast('Quiet hours settings opened');
            else if (title.includes('Token') && title.includes('approaching')) switchTab('queue');
            else if (title.includes('MRI Results')) showToast('Viewing MRI results...');
            else if (title.includes('Schedule')) showToast('Schedule confirmed');
        });
    });

    // Navigate buttons
    document.querySelectorAll('.btn.btn-sm').forEach(btn => {
        if (btn.textContent.includes('Navigate')) {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const text = btn.closest('.row')?.querySelector('.row-title')?.textContent || 'Route';
                showToast('Route to ' + text + ' started!');
            });
        }
    });

    // Departments search input
    document.querySelector('.search-box input')?.addEventListener('input', function() {
        filterDepts(this.value);
    });

    // Filter buttons
    document.querySelectorAll('.filter-chips .chip').forEach(chip => {
        chip.addEventListener('click', function() {
            setChip(this, this.textContent.trim());
        });
    });

    // Department cards
    document.querySelectorAll('.dept-card').forEach(card => {
        const deptRow = card.querySelector('.dept-row');
        deptRow?.addEventListener('click', function() {
            const name = this.querySelector('.dept-name')?.textContent || '';
            const location = this.querySelector('.dept-loc')?.textContent || '';
            showToast(name + ' — ' + location);
        });

        card.querySelectorAll('.btn').forEach((btn, idx) => {
            btn.addEventListener('click', function() {
                if (this.textContent.includes('Token')) {
                    const name = card.querySelector('.dept-name')?.textContent || '';
                    showToast('Token taken! You are assigned to ' + name);
                } else if (this.textContent.includes('Map') || this.textContent.includes('Waitlist')) {
                    switchTab('map');
                }
            });
        });
    });

    // Filter buttons
    document.querySelectorAll('.btn.btn-secondary.btn-sm').forEach(btn => {
        btn.addEventListener('click', function() {
            const text = this.textContent.trim();
            if (text === 'Filter' || text === 'Filter ▾') showToast('Filter options');
            else if (text.includes('Navigate')) {
                const msg = this.closest('.row')?.querySelector('.row-title')?.textContent || 'Route';
                showToast('Route to ' + msg + ' started!');
            }
        });
    });

    // History cards
    document.querySelectorAll('.hist-card').forEach(card => {
        card.addEventListener('click', function() {
            const token = this.querySelector('.hist-token')?.textContent || '';
            const dept = this.querySelector('.hist-dept')?.textContent || '';
            showToast(token + ' — ' + dept);
        });
    });

    // Record buttons
    document.querySelectorAll('[style*="flex:1"]').forEach(btn => {
        if (btn.textContent.includes('⬇')) {
            btn.addEventListener('click', () => showToast('Downloading records...'));
        } else if (btn.textContent.includes('↗')) {
            btn.addEventListener('click', () => showToast('Sharing records...'));
        }
    });

    // Map control buttons
    document.querySelectorAll('.map-ctrl-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const text = this.textContent.trim();
            if (text === '+') showToast('Zoomed in');
            else if (text === '−') showToast('Zoomed out');
            else if (text === '📍') showToast('Centered on your location');
        });
    });

    // Toggle switches
    document.querySelectorAll('.toggle-wrap').forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('on');
        });
    });

    // Alert "Mark all read" button
    document.querySelectorAll('.btn.btn-secondary.btn-sm').forEach(btn => {
        if (btn.textContent.includes('Mark all')) {
            btn.addEventListener('click', () => showToast('All alerts marked as read'));
        }
    });

    // Concierge contact button
    document.querySelector('.btn.btn-primary.btn-sm')?.addEventListener('click', function() {
        if (this.textContent.includes('Contact')) {
            showToast('Connecting to concierge...');
        }
    });
});