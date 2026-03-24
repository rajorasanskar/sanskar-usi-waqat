document.addEventListener('DOMContentLoaded', () => {
    // Mode Switching Logic
    const btnPassenger = document.getElementById('btn-passenger');
    const btnDriver = document.getElementById('btn-driver');
    const passengerView = document.getElementById('passenger-view');
    const driverView = document.getElementById('driver-view');

    btnPassenger.addEventListener('click', () => {
        btnPassenger.classList.add('active');
        btnDriver.classList.remove('active');
        passengerView.classList.add('active');
        passengerView.classList.remove('hidden');
        driverView.classList.remove('active');
        setTimeout(() => driverView.classList.add('hidden'), 300); // Wait for fade out
    });

    btnDriver.addEventListener('click', () => {
        btnDriver.classList.add('active');
        btnPassenger.classList.remove('active');
        driverView.classList.add('active');
        driverView.classList.remove('hidden');
        passengerView.classList.remove('active');
        setTimeout(() => passengerView.classList.add('hidden'), 300);
    });

    // Seat Counter Logic for Driver
    let seats = 2;
    const seatCount = document.getElementById('seat-count');
    const btnMinus = document.getElementById('seat-minus');
    const btnPlus = document.getElementById('seat-plus');

    btnMinus.addEventListener('click', () => {
        if (seats > 1) {
            seats--;
            seatCount.textContent = seats;
        }
    });

    btnPlus.addEventListener('click', () => {
        if (seats < 6) {
            seats++;
            seatCount.textContent = seats;
        }
    });

    // Broadcast Flow Logic
    const btnBroadcast = document.getElementById('btn-broadcast');
    const broadcastOverlay = document.getElementById('broadcast-overlay');
    const btnStopBroadcast = document.getElementById('btn-stop-broadcast');
    const incomingRequest = document.getElementById('incoming-request');
    let broadcastTimeout;

    btnBroadcast.addEventListener('click', () => {
        const dest = document.getElementById('driver-destination').value;
        if (!dest) {
            alert('Please enter a destination to broadcast your route!');
            return;
        }

        // Show broadcasting overlay
        broadcastOverlay.classList.remove('hidden');
        incomingRequest.classList.add('hidden'); // Reset request

         // Simulate finding a match after 4 seconds
        broadcastTimeout = setTimeout(() => {
            incomingRequest.classList.remove('hidden');
        }, 4000);
    });

    btnStopBroadcast.addEventListener('click', () => {
        clearTimeout(broadcastTimeout);
        broadcastOverlay.classList.add('hidden');
    });

    // Handle incoming request actions
    const btnAccept = document.querySelector('.req-actions .accept');
    const btnReject = document.querySelector('.req-actions .reject');

    btnAccept.addEventListener('click', () => {
        alert('Trip confirmed! Navigating to map view...');
        broadcastOverlay.classList.add('hidden');
    });

    btnReject.addEventListener('click', () => {
        incomingRequest.classList.add('hidden');
        // Restart the matching simulation
        broadcastTimeout = setTimeout(() => {
            incomingRequest.classList.remove('hidden');
        }, 4000);
    });
});
