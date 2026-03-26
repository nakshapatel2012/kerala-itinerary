(function () {
    const { meta, travelRules, destinations, days, places } = window.tripData;

    const state = {
        activeDestination: "all",
        coreOnly: false,
        selectedPlaceId: places[0].id
    };

    const destinationMap = new Map(destinations.map((destination) => [destination.id, destination]));
    const placeMap = new Map(places.map((place) => [place.id, place]));
    const markers = new Map();

    const heroStats = document.getElementById("heroStats");
    const routeRibbon = document.getElementById("routeRibbon");
    const tripRules = document.getElementById("tripRules");
    const filterRow = document.getElementById("filterRow");
    const coreOnlyToggle = document.getElementById("coreOnlyToggle");
    const detailPanel = document.getElementById("detailPanel");
    const daysGrid = document.getElementById("daysGrid");
    const destinationGuides = document.getElementById("destinationGuides");

    const allFoodPicks = destinations.reduce((count, destination) => count + destination.foodPicks.length, 0);

    function getDestinationColor(destinationId) {
        return destinationMap.get(destinationId).accent;
    }

    function shadeColor(color, percent) {
        const value = color.replace("#", "");
        const number = parseInt(value, 16);
        const amount = Math.round(2.55 * percent);
        const red = (number >> 16) + amount;
        const green = ((number >> 8) & 0x00ff) + amount;
        const blue = (number & 0x0000ff) + amount;

        return `#${(
            0x1000000 +
            (Math.max(0, Math.min(255, red)) << 16) +
            (Math.max(0, Math.min(255, green)) << 8) +
            Math.max(0, Math.min(255, blue))
        )
            .toString(16)
            .slice(1)}`;
    }

    function createStatCards() {
        const stats = [
            { value: `${days.length}`, label: "Days mapped from the itinerary" },
            { value: `${destinations.length}`, label: "Night bases and route stops" },
            { value: `${places.length}`, label: "Attractions plotted on the map" },
            { value: `${allFoodPicks}`, label: "Restaurant picks from the doc" }
        ];

        heroStats.innerHTML = stats
            .map(
                (stat) => `
                    <article class="stat-card">
                        <span class="stat-value">${stat.value}</span>
                        <span class="stat-label">${stat.label}</span>
                    </article>
                `
            )
            .join("");
    }

    function createRouteRibbon() {
        routeRibbon.innerHTML = destinations
            .map(
                (destination) => `
                    <button
                        class="route-stop ${state.activeDestination === destination.id ? "is-active" : ""}"
                        data-destination="${destination.id}"
                        type="button"
                        style="background: linear-gradient(145deg, ${destination.accent}, ${shadeColor(destination.accent, -18)});"
                    >
                        <small>${destination.dayRange}</small>
                        <strong>${destination.name}</strong>
                        <span>${destination.travelFromPrevious}</span>
                    </button>
                `
            )
            .join("");

        routeRibbon.querySelectorAll("[data-destination]").forEach((button) => {
            button.addEventListener("click", () => setDestinationFilter(button.dataset.destination));
        });
    }

    function accentForDay(day) {
        const baseText = day.base.toLowerCase();
        const destination = destinations.find((item) => baseText.includes(item.name.toLowerCase()));
        return destination ? destination.accent : destinations[0].accent;
    }

    function createTripRules() {
        tripRules.innerHTML = travelRules.map((rule) => `<li>${rule}</li>`).join("");
    }

    function createFilterRow() {
        const filters = [
            { id: "all", name: "All stops", accent: "#b57439" },
            ...destinations.map((destination) => ({
                id: destination.id,
                name: destination.name,
                accent: destination.accent
            }))
        ];

        filterRow.innerHTML = filters
            .map(
                (filter) => `
                    <button
                        class="filter-chip ${state.activeDestination === filter.id ? "is-active" : ""}"
                        data-filter="${filter.id}"
                        type="button"
                        style="${state.activeDestination === filter.id ? `background:${filter.accent};` : ""}"
                    >
                        ${filter.name}
                    </button>
                `
            )
            .join("");

        filterRow.querySelectorAll("[data-filter]").forEach((button) => {
            button.addEventListener("click", () => setDestinationFilter(button.dataset.filter));
        });
    }

    function createDaysGrid() {
        daysGrid.innerHTML = days
            .map((day) => {
                const accent = accentForDay(day);
                return `
                    <article class="day-card">
                        <div class="day-card-header">
                            <span class="day-badge" style="color:${accent};">${day.label}</span>
                            <span class="day-meta">${day.date}</span>
                        </div>
                        <h3>${day.base}</h3>
                        <p class="day-meta">${day.route} | ${day.mood}</p>
                        <ul class="day-list">
                            ${day.plan.map((item) => `<li>${item}</li>`).join("")}
                        </ul>
                        <p style="margin-top:16px;">${day.note}</p>
                    </article>
                `;
            })
            .join("");
    }

    function createPlaceCard(place) {
        const destination = destinationMap.get(place.destination);
        const isSelected = state.selectedPlaceId === place.id;
        const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lon}`;

        return `
            <article class="place-card ${isSelected ? "is-selected" : ""}" id="card-${place.id}">
                <div class="place-meta">
                    <span class="place-tag" style="background:${destination.accent};">${place.type}</span>
                    <span class="day-badge" style="color:${destination.accent};">${place.day}</span>
                </div>
                <h4>${place.name}</h4>
                <div class="place-body">
                    <p>${place.overview}</p>
                    <ul class="place-facts">
                        <li><strong>Why it matters:</strong> ${place.deepDive}</li>
                        <li><strong>Best window:</strong> ${place.idealWindow}</li>
                        <li><strong>Time to budget:</strong> ${place.timeNeeded}</li>
                        <li><strong>Trip note:</strong> ${place.proTip}</li>
                    </ul>
                </div>
                <div class="place-actions">
                    <button
                        class="place-button place-button-primary"
                        type="button"
                        data-place-select="${place.id}"
                        style="background:${destination.accent};"
                    >
                        Show on map
                    </button>
                    <a
                        class="place-button place-button-secondary"
                        href="${googleMapsUrl}"
                        target="_blank"
                        rel="noreferrer"
                        data-place-maps="${place.id}"
                    >
                        Open in Maps
                    </a>
                </div>
            </article>
        `;
    }

    function createDestinationGuides() {
        const visibleDestinations = destinations.filter((destination) => {
            return state.activeDestination === "all" || state.activeDestination === destination.id;
        });

        destinationGuides.innerHTML = visibleDestinations
            .map((destination) => {
                const destinationPlaces = places.filter((place) => {
                    if (place.destination !== destination.id) {
                        return false;
                    }

                    if (state.coreOnly && !place.core) {
                        return false;
                    }

                    return true;
                });

                return `
                    <section class="destination-section" id="${destination.id}">
                        <header class="destination-header">
                            <div class="destination-meta">
                                <span class="mini-tag" style="background:${destination.accent};">${destination.dayRange}</span>
                                <span class="mini-tag" style="background:${shadeColor(destination.accent, -12)};">${destination.focus}</span>
                            </div>
                            <div class="destination-copy">
                                <div>
                                    <p class="panel-kicker">Base Guide</p>
                                    <h3 class="destination-title">${destination.name}</h3>
                                </div>
                                <p>${destination.intro}</p>
                                <p>${destination.strategy}</p>
                                <div class="food-row">
                                    ${destination.foodPicks.map((food) => `<span class="food-pill">${food}</span>`).join("")}
                                </div>
                            </div>
                        </header>
                        <div class="place-grid">
                            ${destinationPlaces.map((place) => createPlaceCard(place)).join("")}
                        </div>
                    </section>
                `;
            })
            .join("");

        destinationGuides.querySelectorAll("[data-place-select]").forEach((button) => {
            button.addEventListener("click", () => selectPlace(button.dataset.placeSelect, true));
        });

        destinationGuides.querySelectorAll("[data-place-maps]").forEach((link) => {
            link.addEventListener("click", (event) => event.stopPropagation());
        });
    }

    const map = L.map("map", {
        zoomControl: true,
        scrollWheelZoom: true
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    L.polyline(
        destinations.map((destination) => [destination.center.lat, destination.center.lon]),
        {
            color: "#8b5d31",
            weight: 4,
            opacity: 0.6,
            dashArray: "10 10"
        }
    ).addTo(map);

    function initializeMarkers() {
        places.forEach((place) => {
            const color = getDestinationColor(place.destination);
            const icon = L.divIcon({
                className: "",
                html: `<div class="marker-pin" style="background:${color};"></div>`,
                iconSize: [16, 16],
                iconAnchor: [8, 8],
                popupAnchor: [0, -8]
            });

            const marker = L.marker([place.lat, place.lon], { icon });
            marker.bindPopup(`
                <div class="map-popup">
                    <h3>${place.name}</h3>
                    <p>${place.overview}</p>
                </div>
            `);

            marker.on("click", () => selectPlace(place.id, false));
            markers.set(place.id, marker);
            marker.addTo(map);
        });

        const bounds = L.latLngBounds(places.map((place) => [place.lat, place.lon]));
        map.fitBounds(bounds.pad(0.18));
    }

    function getFilteredPlaces() {
        return places.filter((place) => {
            const destinationMatch = state.activeDestination === "all" || place.destination === state.activeDestination;
            const coreMatch = !state.coreOnly || place.core;
            return destinationMatch && coreMatch;
        });
    }

    function updateMarkers() {
        const visibleIds = new Set(getFilteredPlaces().map((place) => place.id));

        markers.forEach((marker, id) => {
            if (visibleIds.has(id)) {
                marker.addTo(map);
            } else {
                marker.remove();
            }
        });
    }

    function refreshSelectedCard() {
        document.querySelectorAll(".place-card").forEach((card) => {
            card.classList.toggle("is-selected", card.id === `card-${state.selectedPlaceId}`);
        });
    }

    function renderDetailPanel() {
        const place = placeMap.get(state.selectedPlaceId);
        const destination = destinationMap.get(place.destination);
        const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lon}`;

        detailPanel.innerHTML = `
            <div class="detail-header">
                <div>
                    <p class="panel-kicker">Selected Place</p>
                    <h2 class="detail-title">${place.name}</h2>
                    <p class="detail-subtitle">${place.overview}</p>
                </div>
                <span class="detail-badge" style="color:${destination.accent};">${destination.name} | ${place.day}</span>
            </div>
            <div class="detail-grid">
                <article class="fact-box">
                    <span class="fact-label">Deep Read</span>
                    <p>${place.deepDive}</p>
                </article>
                <article class="fact-box">
                    <span class="fact-label">Best Window</span>
                    <p>${place.idealWindow}</p>
                </article>
                <article class="fact-box">
                    <span class="fact-label">Time Needed</span>
                    <p>${place.timeNeeded}</p>
                </article>
                <article class="fact-box">
                    <span class="fact-label">Trip Note</span>
                    <p>${place.proTip}</p>
                </article>
            </div>
            <div class="detail-actions">
                <a class="button button-primary" href="${googleMapsUrl}" target="_blank" rel="noreferrer">Open In Google Maps</a>
                <button
                    class="button button-secondary"
                    type="button"
                    data-focus-destination="${place.destination}"
                >
                    Show ${destination.name} stops
                </button>
            </div>
            ${place.approximate ? '<p class="map-note">This marker is a representative point for a broad area or region-based experience.</p>' : ""}
        `;

        detailPanel.querySelector("[data-focus-destination]")?.addEventListener("click", (event) => {
            setDestinationFilter(event.currentTarget.dataset.focusDestination);
        });
    }

    function render() {
        createRouteRibbon();
        createFilterRow();
        createDestinationGuides();
        updateMarkers();
        renderDetailPanel();
        refreshSelectedCard();
    }

    function setDestinationFilter(destinationId) {
        state.activeDestination = destinationId;
        const visiblePlaces = getFilteredPlaces();

        if (!visiblePlaces.some((place) => place.id === state.selectedPlaceId)) {
            state.selectedPlaceId = visiblePlaces[0].id;
        }

        render();

        if (destinationId !== "all") {
            const destination = destinationMap.get(destinationId);
            map.flyTo([destination.center.lat, destination.center.lon], 11, { duration: 1.1 });
        } else {
            map.fitBounds(L.latLngBounds(places.map((place) => [place.lat, place.lon])).pad(0.18));
        }
    }

    function selectPlace(placeId, shouldFly) {
        state.selectedPlaceId = placeId;
        renderDetailPanel();
        refreshSelectedCard();

        const marker = markers.get(placeId);
        const place = placeMap.get(placeId);

        if (marker) {
            marker.openPopup();
        }

        if (shouldFly && place) {
            map.flyTo([place.lat, place.lon], 13, { duration: 0.9 });
        }
    }

    coreOnlyToggle.addEventListener("change", () => {
        state.coreOnly = coreOnlyToggle.checked;
        const visiblePlaces = getFilteredPlaces();

        if (!visiblePlaces.some((place) => place.id === state.selectedPlaceId)) {
            state.selectedPlaceId = visiblePlaces[0].id;
        }

        render();
    });

    createStatCards();
    createRouteRibbon();
    createTripRules();
    createDaysGrid();
    initializeMarkers();
    render();

    document.title = `${meta.title} | ${meta.tripLabel}`;
})();
