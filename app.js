document.addEventListener('DOMContentLoaded', () => {
    // Top Tabs Logic
    const tabRide = document.getElementById('tab-ride');
    const tabDrive = document.getElementById('tab-drive');
    const viewRide = document.getElementById('view-ride');
    const viewDrive = document.getElementById('view-drive');
    const viewMatches = document.getElementById('view-matches');

    tabRide.addEventListener('click', () => {
        tabRide.classList.add('active');
        tabDrive.classList.remove('active');
        viewRide.classList.remove('hidden');
        viewDrive.classList.add('hidden');
        viewMatches.classList.add('hidden');
    });

    tabDrive.addEventListener('click', () => {
        tabDrive.classList.add('active');
        tabRide.classList.remove('active');
        viewDrive.classList.remove('hidden');
        viewRide.classList.add('hidden');
        viewMatches.classList.add('hidden');
    });

    // Ride Flow (Passenger)
    const btnSearchDest = document.getElementById('btn-search-dest');
    const btnBack = document.getElementById('btn-back');

    btnSearchDest.addEventListener('click', () => {
        viewRide.classList.add('hidden');
        viewMatches.classList.remove('hidden');
    });

    btnBack.addEventListener('click', () => {
        viewMatches.classList.add('hidden');
        viewRide.classList.remove('hidden');
    });

    // Seat Counter
    let seats = 3;
    const seatCount = document.getElementById('seat-count');
    const btnMinus = document.getElementById('seat-minus');
    const btnPlus = document.getElementById('seat-plus');

    btnMinus.addEventListener('click', () => {
        if (seats > 1) { seats--; seatCount.textContent = seats; }
    });

    btnPlus.addEventListener('click', () => {
        if (seats < 6) { seats++; seatCount.textContent = seats; }
    });

    // Drive Flow (Driver Online)
    const btnGoOnline = document.getElementById('btn-go-online');
    const driverHud = document.getElementById('driver-hud');
    const btnOffline = document.getElementById('btn-offline');
    const incomingRequest = document.getElementById('incoming-request');
    const reqTimer = document.getElementById('req-timer');
    let requestTimeout;
    let timerInterval;

    btnGoOnline.addEventListener('click', () => {
        const dest = document.getElementById('driver-dest').value;
        if (!dest) {
            alert('Please enter your destination first.');
            return;
        }

        driverHud.classList.remove('hidden');
        incomingRequest.classList.add('hidden');

        // Simulate incoming ping after 3 seconds
        requestTimeout = setTimeout(() => {
            incomingRequest.classList.remove('hidden');
            startTimer();
        }, 3000);
    });

    btnOffline.addEventListener('click', () => {
        driverHud.classList.add('hidden');
        clearTimeout(requestTimeout);
        clearInterval(timerInterval);
    });

    const btnAccept = document.getElementById('btn-accept');
    const btnDecline = document.getElementById('btn-decline');

    btnAccept.addEventListener('click', () => {
        clearInterval(timerInterval);
        alert('Route Updated! Navigating to pickup...');
        driverHud.classList.add('hidden');
    });

    btnDecline.addEventListener('click', () => {
        clearInterval(timerInterval);
        incomingRequest.classList.add('hidden');
        // Simulate next ping
        requestTimeout = setTimeout(() => {
            incomingRequest.classList.remove('hidden');
            startTimer();
        }, 3000);
    });

    function startTimer() {
        let width = 100;
        reqTimer.style.width = width + '%';
        clearInterval(timerInterval);
        
        timerInterval = setInterval(() => {
            width -= 1; // Decrease by 1%
            reqTimer.style.width = width + '%';
            if (width <= 0) {
                clearInterval(timerInterval);
                btnDecline.click(); // Auto-decline if missed
            }
        }, 50); // 5 seconds total
    }

    // Nav Drawers Logic
    const btnMenu = document.getElementById('btn-menu');
    const btnProfile = document.getElementById('btn-profile');
    const sideMenu = document.getElementById('side-menu');
    const profilePanel = document.getElementById('profile-panel');
    const drawerOverlay = document.getElementById('drawer-overlay');
    const closeMenu = document.getElementById('close-menu');
    const closeProfile = document.getElementById('close-profile');

    const openDrawer = (drawer) => {
        drawer.classList.add('open');
        drawerOverlay.classList.add('active');
    };

    const closeAllDrawers = () => {
        sideMenu.classList.remove('open');
        profilePanel.classList.remove('open');
        drawerOverlay.classList.remove('active');
    };

    btnMenu.addEventListener('click', () => openDrawer(sideMenu));
    btnProfile.addEventListener('click', () => openDrawer(profilePanel));
    
    closeMenu.addEventListener('click', closeAllDrawers);
    closeProfile.addEventListener('click', closeAllDrawers);
    drawerOverlay.addEventListener('click', closeAllDrawers);

    // Full Screen Modals Logic
    const btnOpenSettings = document.getElementById('btn-open-settings');
    const settingsModal = document.getElementById('settings-modal');
    const closeSettings = document.getElementById('close-settings');

    const btnOpenEditProfile = document.getElementById('btn-open-edit-profile');
    const editProfileModal = document.getElementById('edit-profile-modal');
    const closeEditProfileModal = document.getElementById('close-edit-profile-modal');
    const btnSaveProfile = document.getElementById('btn-save-profile');

    if (btnOpenSettings) {
        btnOpenSettings.addEventListener('click', (e) => {
            e.preventDefault();
            settingsModal.classList.add('open');
            closeAllDrawers(); // auto close side drawer
        });
        closeSettings.addEventListener('click', () => settingsModal.classList.remove('open'));
    }

    if (btnOpenEditProfile) {
        btnOpenEditProfile.addEventListener('click', () => {
            editProfileModal.classList.add('open');
            closeAllDrawers();
        });
        closeEditProfileModal.addEventListener('click', () => editProfileModal.classList.remove('open'));
        btnSaveProfile.addEventListener('click', () => {
            alert("Profile saved successfully!");
            editProfileModal.classList.remove('open');
        });
    }

});
