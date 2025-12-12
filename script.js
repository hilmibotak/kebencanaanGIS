// Global variables
let map;
let markers = [];
let markerClusterGroup;
let currentFilter = 'all';

// Disaster data - TRENDING & VIRAL disasters in Indonesia (Updated Dec 11, 2025)
const disasterData = [
    // 🔥 MOST VIRAL: Banjir Besar Sumatera (990+ korban meninggal)
    {
        id: 1,
        type: 'flood',
        lat: 4.0917,
        lng: 96.1163,
        magnitude: 5,
        location: 'Aceh Tamiang, Aceh',
        time: '2025-12-11 03:00:00',
        depth: '8 meter',
        description: 'Banjir bandang dahsyat menerjang Aceh Tamiang, 990+ korban meninggal dunia. Bencana terbesar 2025.',
        casualties: '990 meninggal, 8,500 mengungsi, 72 hilang',
        status: 'critical',
        source: 'BNPB',
        trending: true,
        viral: true
    },
    {
        id: 2,
        type: 'flood',
        lat: 0.9471,
        lng: 100.4172,
        magnitude: 4,
        location: 'Agam, Sumatera Barat',
        time: '2025-12-10 15:30:00',
        depth: '5 meter',
        description: 'Banjir bandang dan longsor di Agam, 192 korban meninggal, 72 orang masih hilang.',
        casualties: '192 meninggal, 72 hilang, 5,200 mengungsi',
        status: 'critical',
        source: 'BPBD Sumbar',
        trending: true,
        viral: true
    },
    {
        id: 3,
        type: 'flood',
        lat: 1.4748,
        lng: 99.1063,
        magnitude: 4,
        location: 'Tapanuli Tengah, Sumut',
        time: '2025-12-09 20:45:00',
        depth: '4 meter',
        description: 'Banjir bandang melanda Sibolga dan sekitarnya, menghanyutkan ratusan rumah.',
        casualties: '87 meninggal, 45 hilang, 12,000 mengungsi',
        status: 'critical',
        source: 'BPBD Sumut',
        trending: true,
        viral: true
    },
    
    // 🌋 TRENDING: Erupsi Gunung Semeru
    {
        id: 4,
        type: 'volcano',
        lat: -8.1081,
        lng: 112.9222,
        magnitude: 4,
        location: 'Gunung Semeru, Lumajang',
        time: '2025-12-11 14:20:00',
        depth: 'Status Awas IV',
        description: 'Erupsi Gunung Semeru dengan awan panas sejauh 8 km, kolom abu setinggi 15 km. Status Awas Level IV.',
        casualties: '15,000 jiwa dievakuasi, 3 korban luka',
        status: 'critical',
        source: 'PVMBG',
        trending: true
    },

    // 🏔️ VIRAL: Tanah Longsor Banjarnegara  
    {
        id: 5,
        type: 'landslide',
        lat: -7.4054,
        lng: 109.6846,
        magnitude: 3,
        location: 'Banjarnegara, Jawa Tengah',
        time: '2025-12-11 11:15:00',
        depth: '25 meter',
        description: 'Longsor besar di Banjarnegara menimbun 2 desa, 45 korban meninggal tertimbun tanah.',
        casualties: '45 meninggal, 23 hilang, 3,800 mengungsi',
        status: 'critical',
        source: 'BPBD Jateng',
        trending: true
    },

    // 💥 TRENDING: Ledakan Amunisi Garut
    {
        id: 6,
        type: 'explosion',
        lat: -7.2125,
        lng: 107.9024,
        magnitude: 3,
        location: 'Garut, Jawa Barat',
        time: '2025-12-11 09:30:00',
        depth: 'Ledakan Dahsyat',
        description: 'Ledakan gudang amunisi TNI di Garut mengguncang radius 10 km, terdengar hingga Bandung.',
        casualties: '12 meninggal, 85 luka-luka, 2,500 mengungsi',
        status: 'critical',
        source: 'TNI AD & BPBD Jabar',
        trending: true
    },

    // 🌊 Banjir Bandang Bali (VIRAL)
    {
        id: 7,
        type: 'flood',
        lat: -8.4095,
        lng: 115.1889,
        magnitude: 3,
        location: 'Denpasar, Bali',
        time: '2025-12-11 06:45:00',
        depth: '2.5 meter',
        description: 'Banjir bandang di Bali akibat hujan ekstrem 12 jam non-stop, menghanyutkan kendaraan.',
        casualties: '18 meninggal, 8,200 terdampak, 1,500 mengungsi',
        status: 'active',
        source: 'BPBD Bali',
        trending: true
    },

    // 🌊 Banjir Pekalongan & Longsor
    {
        id: 8,
        type: 'flood',
        lat: -6.8886,
        lng: 109.6753,
        magnitude: 2,
        location: 'Pekalongan, Jawa Tengah',
        time: '2025-12-11 04:20:00',
        depth: '1.8 meter',
        description: 'Banjir dan longsor simultan di Pekalongan, mengisolasi 5 desa di wilayah pegunungan.',
        casualties: '8 meninggal, 12 hilang, 4,500 terdampak',
        status: 'active',
        source: 'BPBD Jateng',
        trending: true
    },

    // 🌊 Banjir Bandang Demak
    {
        id: 9,
        type: 'flood',
        lat: -6.8906,
        lng: 110.6389,
        magnitude: 2,
        location: 'Demak, Jawa Tengah',
        time: '2025-12-11 02:15:00',
        depth: '2 meter',
        description: 'Banjir bandang di Demak akibat jebolnya tanggul Sungai Wulan, menghanyutkan puluhan rumah.',
        casualties: '6 meninggal, 3,200 mengungsi',
        status: 'active',
        source: 'BPBD Jateng'
    },

    // 🔥 Karhutla Sulawesi Selatan (TRENDING)
    {
        id: 10,
        type: 'fire',
        lat: -4.5585,
        lng: 119.9770,
        magnitude: 3,
        location: 'Bone, Sulawesi Selatan',
        time: '2025-12-10 16:00:00',
        depth: '15,000 hektar',
        description: 'Kebakaran hutan dan lahan gambut seluas 15,000 hektar di Sulsel, asap tebal hingga Makassar.',
        casualties: '25,000 jiwa terdampak kabut asap',
        status: 'active',
        source: 'KLHK & BNPB',
        trending: true
    },

    // ⚡ Gempa Bengkulu 
    {
        id: 11,
        type: 'earthquake',
        lat: -4.2701,
        lng: 101.8449,
        magnitude: 6.1,
        location: 'Bengkulu Utara, Bengkulu',
        time: '2025-12-11 13:45:00',
        depth: '18 km',
        description: 'Gempa magnitudo 6.1 SR guncang Bengkulu, dirasakan hingga Jambi dan Lampung.',
        casualties: '5 meninggal, 87 luka-luka, 15,000 bangunan rusak',
        status: 'active',
        source: 'BMKG',
        trending: true
    },

    // 🌊 Banjir Jabodetabek (VIRAL)
    {
        id: 12,
        type: 'flood',
        lat: -6.2088,
        lng: 106.8456,
        magnitude: 3,
        location: 'Jakarta, Bogor, Depok, Bekasi',
        time: '2025-12-11 05:00:00',
        depth: '2.2 meter',
        description: 'Banjir besar melanda Jabodetabek, 13 pintu air dibuka, transportasi lumpuh total.',
        casualties: '8 meninggal, 85,000 mengungsi',
        status: 'critical',
        source: 'BPBD DKI & Jabar',
        trending: true,
        viral: true
    }
];

// Initialize map with error handling
function initMap() {
    try {
        if (typeof L === 'undefined') {
            throw new Error('Leaflet library not loaded');
        }
        
        showLoadingProgress(20);
        map = L.map('map').setView([-2.5489, 118.0149], 5); // Center on Indonesia
        
        showLoadingProgress(40);

    // Add tile layers with multiple options
    const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    });

    const satelliteLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: '© Esri'
    });

    const topoLayer = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenTopoMap contributors'
    });

    // Add default layer
    osmLayer.addTo(map);

    // Layer control
    const baseLayers = {
        "OpenStreetMap": osmLayer,
        "Satelit": satelliteLayer,
        "Topografi": topoLayer
    };
    
    L.control.layers(baseLayers).addTo(map);

    // Initialize marker cluster group
    markerClusterGroup = L.markerClusterGroup({
        chunkedLoading: true,
        spiderfyOnMaxZoom: false,
        showCoverageOnHover: false
    });

    map.addLayer(markerClusterGroup);

        showLoadingProgress(60);
        
        // Load disaster markers
        loadDisasterMarkers();
        
        showLoadingProgress(80);
        
        // Initialize additional features
        initializeSearchFeature();
        initializeThemeToggle();
        createAnalyticsChart();
        updateTimeline();
        
        showLoadingProgress(100);
        
        // Hide loading indicator
        setTimeout(() => {
            document.getElementById('loading').classList.add('hidden');
        }, 1500);
        
    } catch (error) {
        console.error('Map initialization failed:', error);
        showErrorMessage('Gagal memuat peta. Silakan refresh halaman.');
    }
}

// Create custom markers for different disaster types
function createDisasterIcon(disaster) {
    const iconMap = {
        earthquake: { icon: 'fa-mountain', color: '#fbbf24', bgColor: '#fef3c7' },
        flood: { icon: 'fa-water', color: '#3b82f6', bgColor: '#dbeafe' },
        volcano: { icon: 'fa-fire', color: '#ef4444', bgColor: '#fed7d7' },
        tsunami: { icon: 'fa-waves', color: '#8b5cf6', bgColor: '#e9d5ff' },
        landslide: { icon: 'fa-mountain', color: '#78716c', bgColor: '#f5f5f4' },
        explosion: { icon: 'fa-bomb', color: '#dc2626', bgColor: '#fee2e2' },
        fire: { icon: 'fa-fire-flame-curved', color: '#ea580c', bgColor: '#fed7aa' }
    };

    const config = iconMap[disaster.type];
    const size = disaster.magnitude > 5 || disaster.magnitude > 3 ? 'large' : 'medium';
    const iconSize = size === 'large' ? [40, 40] : [30, 30];

    return L.divIcon({
        className: `custom-marker ${disaster.type}`,
        html: `<div style="
            background: ${config.bgColor};
            border: 3px solid ${config.color};
            width: ${iconSize[0]}px;
            height: ${iconSize[1]}px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            ${disaster.trending ? 'animation: pulse 2s infinite;' : ''}
        ">
            <i class="fas ${config.icon}" style="color: ${config.color}; font-size: ${size === 'large' ? '16px' : '12px'};"></i>
        </div>`,
        iconSize: iconSize,
        iconAnchor: [iconSize[0]/2, iconSize[1]/2]
    });
}

// Load disaster markers on map
function loadDisasterMarkers() {
    // Clear existing markers
    markerClusterGroup.clearLayers();
    markers = [];

    // Filter data based on current filter
    const filteredData = currentFilter === 'all' 
        ? disasterData 
        : disasterData.filter(disaster => disaster.type === currentFilter);

    filteredData.forEach(disaster => {
        const marker = L.marker([disaster.lat, disaster.lng], {
            icon: createDisasterIcon(disaster)
        });

        // Create popup content
        const popupContent = createPopupContent(disaster);
        marker.bindPopup(popupContent, {
            maxWidth: 300,
            className: 'disaster-popup'
        });

        // Add click event
        marker.on('click', () => {
            showDisasterModal(disaster);
        });

        markers.push(marker);
        markerClusterGroup.addLayer(marker);
    });

    // Update statistics
    updateStatistics();
    updateRecentDisasters();
}

// Create popup content
function createPopupContent(disaster) {
    const typeLabels = {
        earthquake: 'Gempa Bumi',
        flood: 'Banjir',
        volcano: 'Aktivitas Vulkanik',
        tsunami: 'Peringatan Tsunami',
        landslide: 'Tanah Longsor',
        explosion: 'Ledakan',
        fire: 'Kebakaran Hutan'
    };

    const formatTime = (timeStr) => {
        const date = new Date(timeStr);
        return date.toLocaleString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    let magnitudeInfo = '';
    if (disaster.type === 'earthquake') {
        magnitudeInfo = `<strong>Magnitudo:</strong> ${disaster.magnitude} SR<br>`;
    } else if (disaster.type === 'flood') {
        magnitudeInfo = `<strong>Kedalaman:</strong> ${disaster.depth}<br>`;
    } else if (disaster.type === 'volcano') {
        magnitudeInfo = `<strong>Status:</strong> ${disaster.depth}<br>`;
    }

    return `
        <div class="popup-header">
            <i class="fas ${getDisasterIcon(disaster.type)}"></i>
            <span>${typeLabels[disaster.type]}</span>
            ${disaster.trending ? '<span style="background: #ef4444; color: white; padding: 2px 6px; border-radius: 10px; font-size: 10px; margin-left: 8px;">TRENDING</span>' : ''}
        </div>
        <div class="popup-info">
            <div><strong>Lokasi:</strong> ${disaster.location}</div>
            <div><strong>Waktu:</strong> ${formatTime(disaster.time)}</div>
            ${magnitudeInfo}
            <div><strong>Korban:</strong> ${disaster.casualties}</div>
            <hr style="margin: 8px 0; border: none; height: 1px; background: #e5e7eb;">
            <div style="margin-top: 8px;">
                <button onclick="showDisasterModal(${disaster.id})" 
                        style="background: #3b82f6; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                    Detail Lengkap
                </button>
            </div>
        </div>
    `;
}

// Get disaster icon
function getDisasterIcon(type) {
    const icons = {
        earthquake: 'fa-mountain',
        flood: 'fa-water',
        volcano: 'fa-fire',
        tsunami: 'fa-waves',
        landslide: 'fa-mountain',
        explosion: 'fa-bomb', 
        fire: 'fa-fire-flame-curved'
    };
    return icons[type];
}

// Update statistics (count disaster points on map)
function updateStatistics() {
    // Count actual disaster points by type from the data
    
    // 1. Count earthquake points
    const earthquakeCount = disasterData.filter(d => d.type === 'earthquake').length;
    document.getElementById('earthquakeCount').textContent = earthquakeCount;
    
    // 2. Count flood points
    const floodCount = disasterData.filter(d => d.type === 'flood').length;
    document.getElementById('floodCount').textContent = floodCount;
    
    // 3. Count volcano points
    const volcanoCount = disasterData.filter(d => d.type === 'volcano').length;
    document.getElementById('volcanoCount').textContent = volcanoCount;
    
    // 4. Count landslide points
    const landslideCount = disasterData.filter(d => d.type === 'landslide').length;
    const landslideElement = document.getElementById('landslideCount');
    if (landslideElement) landslideElement.textContent = landslideCount;
    
    // 5. Count explosion points
    const explosionCount = disasterData.filter(d => d.type === 'explosion').length;
    const explosionElement = document.getElementById('explosionCount');
    if (explosionElement) explosionElement.textContent = explosionCount;
    
    // 6. Count fire points
    const fireCount = disasterData.filter(d => d.type === 'fire').length;
    const fireElement = document.getElementById('fireCount');
    if (fireElement) fireElement.textContent = fireCount;
    
    // Update summary statistics
    updateSummaryStats();
}

// Update summary statistics in header
function updateSummaryStats() {
    // Calculate total disaster points and critical points
    const totalPoints = disasterData.length;
    const criticalPoints = disasterData.filter(disaster => 
        disaster.status === 'critical'
    ).length;
    
    // Update DOM elements if they exist
    const totalStatsElement = document.querySelector('.stat-item');
    const criticalStatsElement = document.querySelectorAll('.stat-item')[1];
    
    if (totalStatsElement) {
        totalStatsElement.innerHTML = `<strong>${totalPoints}</strong> Total Titik`;
    }
    if (criticalStatsElement) {
        criticalStatsElement.innerHTML = `<strong>${criticalPoints}</strong> Lokasi Kritis`;
    }
}

// Update recent disasters list (prioritize trending/viral disasters)
function updateRecentDisasters() {
    const recentDisasters = disasterData
        .sort((a, b) => {
            // Prioritize viral disasters first
            if (a.viral && !b.viral) return -1;
            if (!a.viral && b.viral) return 1;
            
            // Then prioritize trending disasters
            if (a.trending && !b.trending) return -1;
            if (!a.trending && b.trending) return 1;
            
            // Then sort by severity (critical > active > monitoring > safe)
            const statusPriority = { critical: 0, active: 1, monitoring: 2, safe: 3 };
            const statusDiff = (statusPriority[a.status] || 3) - (statusPriority[b.status] || 3);
            if (statusDiff !== 0) return statusDiff;
            
            // Finally sort by time (newest first)
            return new Date(b.time) - new Date(a.time);
        })
        .slice(0, 6); // Show top 6 disasters

    const disasterList = document.getElementById('disasterList');
    disasterList.innerHTML = '';

    recentDisasters.forEach(disaster => {
        const item = createDisasterListItem(disaster);
        disasterList.appendChild(item);
    });
}

// Create disaster list item
function createDisasterListItem(disaster) {
    const div = document.createElement('div');
    div.className = 'disaster-item';
    div.onclick = () => showDisasterModal(disaster.id);

    const typeLabels = {
        earthquake: 'Gempa Bumi',
        flood: 'Banjir',
        volcano: 'Gunung Api',
        tsunami: 'Tsunami',
        landslide: 'Tanah Longsor',
        explosion: 'Ledakan',
        fire: 'Kebakaran Hutan'
    };

    const formatTime = (timeStr) => {
        const date = new Date(timeStr);
        const now = new Date();
        const diff = now - date;
        const hours = Math.floor(diff / (1000 * 60 * 60));
        
        if (hours < 1) return 'Baru saja';
        if (hours < 24) return `${hours} jam lalu`;
        return `${Math.floor(hours / 24)} hari lalu`;
    };

    const getMagnitudeClass = (disaster) => {
        if (disaster.type === 'earthquake') {
            if (disaster.magnitude >= 6) return 'high';
            if (disaster.magnitude >= 5) return 'medium';
            return 'low';
        }
        if (disaster.magnitude >= 4) return 'high';
        if (disaster.magnitude >= 3) return 'medium';
        return 'low';
    };

    div.innerHTML = `
        <div class="disaster-header">
            <div class="disaster-type">
                <i class="fas ${getDisasterIcon(disaster.type)}"></i>
                ${typeLabels[disaster.type]}
                ${disaster.viral ? '<span class="viral-badge">🔥 VIRAL</span>' : ''}
                ${disaster.trending && !disaster.viral ? '<span class="trending-badge">📈 TREND</span>' : ''}
            </div>
            <div class="disaster-time">${formatTime(disaster.time)}</div>
        </div>
        <div class="disaster-location">${disaster.location}</div>
        <div class="disaster-magnitude ${getMagnitudeClass(disaster)}">
            ${disaster.type === 'earthquake' ? `M${disaster.magnitude}` : `Level ${disaster.magnitude}`}
        </div>
    `;

    return div;
}

// Show disaster detail modal
function showDisasterModal(disasterId) {
    const disaster = disasterData.find(d => d.id === disasterId);
    if (!disaster) return;

    const typeLabels = {
        earthquake: 'Gempa Bumi',
        flood: 'Banjir',
        volcano: 'Aktivitas Vulkanik',
        tsunami: 'Peringatan Tsunami',
        landslide: 'Tanah Longsor',
        explosion: 'Ledakan',
        fire: 'Kebakaran Hutan'
    };

    const formatTime = (timeStr) => {
        const date = new Date(timeStr);
        return date.toLocaleString('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusBadge = (status) => {
        const statusMap = {
            critical: { label: 'Kritis', color: '#ef4444', bg: '#fee2e2' },
            active: { label: 'Aktif', color: '#f59e0b', bg: '#fef3c7' },
            monitoring: { label: 'Dipantau', color: '#3b82f6', bg: '#dbeafe' },
            safe: { label: 'Aman', color: '#10b981', bg: '#d1fae5' }
        };
        const config = statusMap[status];
        return `<span style="background: ${config.bg}; color: ${config.color}; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600;">${config.label}</span>`;
    };

    document.getElementById('modalTitle').innerHTML = `
        <i class="fas ${getDisasterIcon(disaster.type)}"></i>
        ${typeLabels[disaster.type]} - ${disaster.location}
    `;

    let specificInfo = '';
    if (disaster.type === 'earthquake') {
        specificInfo = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1rem 0;">
                <div><strong>Magnitudo:</strong> ${disaster.magnitude} SR</div>
                <div><strong>Kedalaman:</strong> ${disaster.depth}</div>
            </div>
        `;
    } else if (disaster.type === 'flood') {
        specificInfo = `
            <div style="margin: 1rem 0;">
                <strong>Ketinggian Air:</strong> ${disaster.depth}
            </div>
        `;
    } else if (disaster.type === 'volcano') {
        specificInfo = `
            <div style="margin: 1rem 0;">
                <strong>Status Alert:</strong> ${disaster.depth}
            </div>
        `;
    }

    document.getElementById('modalBody').innerHTML = `
        <div style="margin-bottom: 1rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <div><strong>Status:</strong> ${getStatusBadge(disaster.status)}</div>
                ${disaster.trending ? '<div style="background: linear-gradient(45deg, #ef4444, #f97316); color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: 600;"><i class="fas fa-fire"></i> TRENDING</div>' : ''}
            </div>
            
            <div style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                <div style="margin-bottom: 0.5rem;"><strong>Waktu Kejadian:</strong></div>
                <div style="color: #6b7280;">${formatTime(disaster.time)}</div>
            </div>

            ${specificInfo}

            <div style="margin: 1rem 0;">
                <strong>Deskripsi:</strong>
                <p style="margin-top: 0.5rem; line-height: 1.6; color: #4b5563;">${disaster.description}</p>
            </div>

            <div style="background: #fef3c7; padding: 1rem; border-radius: 8px; border-left: 4px solid #f59e0b; margin: 1rem 0;">
                <div style="font-weight: 600; color: #92400e; margin-bottom: 0.5rem;">
                    <i class="fas fa-exclamation-triangle"></i> Dampak & Korban
                </div>
                <div style="color: #78350f;">${disaster.casualties}</div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1.5rem; padding-top: 1rem; border-top: 1px solid #e5e7eb;">
                <div>
                    <strong>Sumber Data:</strong><br>
                    <span style="color: #6b7280;">${disaster.source}</span>
                </div>
                <div>
                    <strong>Koordinat:</strong><br>
                    <span style="color: #6b7280;">${disaster.lat.toFixed(4)}, ${disaster.lng.toFixed(4)}</span>
                </div>
            </div>

            <div style="margin-top: 1.5rem; padding: 1rem; background: #f0f9ff; border-radius: 8px; border-left: 4px solid #0284c7;">
                <div style="font-weight: 600; color: #0c4a6e; margin-bottom: 0.5rem;">
                    <i class="fas fa-info-circle"></i> Saran Tindakan
                </div>
                <div style="color: #0369a1; font-size: 14px;">
                    ${getActionAdvice(disaster)}
                </div>
            </div>
        </div>
    `;

    document.getElementById('disasterModal').classList.add('show');
}

// Get action advice based on disaster type
function getActionAdvice(disaster) {
    const advice = {
        earthquake: 'Jauhi bangunan tinggi, lindungi kepala, bersiaplah untuk gempa susulan. Jika di pantai, segera menuju ke tempat yang lebih tinggi.',
        flood: 'Hindari daerah yang tergenang, jangan menyeberang air yang mengalir deras, siapkan dokumen penting di tempat yang aman.',
        volcano: 'Gunakan masker untuk melindungi dari abu vulkanik, tutup jendela dan pintu, hindari aktivitas di luar ruangan.',
        tsunami: 'Segera menuju ke dataran tinggi minimal 30 meter di atas permukaan laut atau masuk ke dalam gedung tinggi minimal lantai 3.'
    };
    return advice[disaster.type];
}

// Filter disasters
function filterDisasters(type) {
    currentFilter = type;
    
    // Update active nav item
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-filter="${type}"]`).classList.add('active');
    
    // Reload markers
    loadDisasterMarkers();
}

// Center map to Indonesia
function centerMap() {
    map.setView([-2.5489, 118.0149], 5);
}

// Toggle fullscreen
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

// Refresh data
function refreshData() {
    document.getElementById('loading').classList.remove('hidden');
    
    // Simulate data refresh
    setTimeout(() => {
        loadDisasterMarkers();
        updateLastUpdate();
        document.getElementById('loading').classList.add('hidden');
        
        // Show success notification
        showNotification('Data berhasil diperbarui!', 'success');
    }, 2000);
}

// Update last update time
function updateLastUpdate() {
    const now = new Date();
    const timeStr = now.toLocaleString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('lastUpdate').textContent = timeStr + ' WIB';
    
    // Update analytics and timeline
    updateTimeline();
    createAnalyticsChart();
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span style="margin-left: 8px;">${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Close modal
function closeModal() {
    document.getElementById('disasterModal').classList.remove('show');
}

// Close alert banner
function closeAlert() {
    document.getElementById('alertBanner').style.display = 'none';
}

// Share disaster info
function shareDisaster() {
    if (navigator.share) {
        navigator.share({
            title: 'Informasi Bencana - SIG Indonesia',
            text: 'Lihat informasi bencana terkini di Indonesia',
            url: window.location.href
        });
    } else {
        // Fallback for browsers that don't support Web Share API
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Link telah disalin ke clipboard!', 'success');
        });
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Initialize app with enhanced loading
    setTimeout(() => {
        initMap();
    }, 500);
    
    // Add navigation event listeners
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            const filter = item.dataset.filter;
            filterDisasters(filter);
        });
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K for search focus
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('locationSearch')?.focus();
        }
        
        // Ctrl/Cmd + D for dark mode toggle
        if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
            e.preventDefault();
            document.getElementById('themeToggle')?.click();
        }
        
        // Escape to close modals
        if (e.key === 'Escape') {
            closeModal();
            document.getElementById('searchSuggestions').style.display = 'none';
        }
    });
    
    // Close modal when clicking outside
    document.getElementById('disasterModal').addEventListener('click', (e) => {
        if (e.target.id === 'disasterModal') {
            closeModal();
        }
    });
    
    // Auto-update data every 5 minutes
    setInterval(() => {
        updateLastUpdate();
    }, 300000);
    
    // Update time every minute
    setInterval(() => {
        updateLastUpdate();
    }, 60000);
});

// Enhanced Loading Functions
function showLoadingProgress(percentage) {
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        progressBar.style.width = percentage + '%';
    }
}

function showErrorMessage(message) {
    document.getElementById('loading').classList.add('hidden');
    const errorDiv = document.getElementById('errorMessage');
    if (errorDiv) {
        errorDiv.querySelector('p').textContent = message;
        errorDiv.classList.remove('hidden');
    }
}

function retryLoadData() {
    document.getElementById('errorMessage').classList.add('hidden');
    document.getElementById('loading').classList.remove('hidden');
    setTimeout(() => {
        initMap();
    }, 500);
}

// Search Functionality
function initializeSearchFeature() {
    const searchInput = document.getElementById('locationSearch');
    const suggestionsDiv = document.getElementById('searchSuggestions');
    
    if (!searchInput) return;
    
    // Debounced search function
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(e.target.value);
        }, 300);
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-container')) {
            suggestionsDiv.style.display = 'none';
        }
    });
}

function performSearch(query) {
    const suggestionsDiv = document.getElementById('searchSuggestions');
    if (query.length < 2) {
        suggestionsDiv.style.display = 'none';
        return;
    }
    
    // Filter disasters by location
    const matches = disasterData.filter(disaster => 
        disaster.location.toLowerCase().includes(query.toLowerCase()) ||
        disaster.type.toLowerCase().includes(query.toLowerCase())
    );
    
    displaySearchSuggestions(matches.slice(0, 5));
}

function displaySearchSuggestions(matches) {
    const suggestionsDiv = document.getElementById('searchSuggestions');
    
    if (matches.length === 0) {
        suggestionsDiv.style.display = 'none';
        return;
    }
    
    suggestionsDiv.innerHTML = matches.map(disaster => `
        <div class="search-suggestion" onclick="focusOnDisaster(${disaster.id})">
            <strong>${disaster.location}</strong>
            <br><small>${disaster.type.charAt(0).toUpperCase() + disaster.type.slice(1)} - ${disaster.status}</small>
        </div>
    `).join('');
    
    suggestionsDiv.style.display = 'block';
}

function focusOnDisaster(disasterId) {
    const disaster = disasterData.find(d => d.id === disasterId);
    if (disaster && map) {
        map.setView([disaster.lat, disaster.lng], 8);
        showDisasterModal(disasterId);
        document.getElementById('searchSuggestions').style.display = 'none';
        document.getElementById('locationSearch').value = disaster.location;
    }
}

// Dark Mode Toggle
function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Set initial theme
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
    
    themeToggle?.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Show notification
        showNotification(`Switched to ${newTheme} mode`, 'success');
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#themeToggle i');
    if (icon) {
        icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
}

// Analytics Chart
function createAnalyticsChart() {
    const canvas = document.getElementById('disasterChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Calculate disaster distribution
    const disasterCounts = {};
    disasterData.forEach(disaster => {
        disasterCounts[disaster.type] = (disasterCounts[disaster.type] || 0) + 1;
    });
    
    // Simple pie chart implementation
    const colors = {
        flood: '#3b82f6',
        earthquake: '#fbbf24', 
        volcano: '#ef4444',
        landslide: '#78716c',
        explosion: '#dc2626',
        fire: '#ea580c'
    };
    
    drawPieChart(ctx, disasterCounts, colors);
}

function drawPieChart(ctx, data, colors) {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    
    const total = Object.values(data).reduce((sum, val) => sum + val, 0);
    let currentAngle = -Math.PI / 2;
    
    // Clear canvas
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    // Draw pie slices
    Object.entries(data).forEach(([type, count]) => {
        const sliceAngle = (count / total) * 2 * Math.PI;
        
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        
        ctx.fillStyle = colors[type] || '#64748b';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Draw labels
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
        const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px Inter';
        ctx.textAlign = 'center';
        ctx.fillText(count.toString(), labelX, labelY);
        
        currentAngle += sliceAngle;
    });
}

// Timeline Update
function updateTimeline() {
    const timelineContainer = document.getElementById('timelineContainer');
    if (!timelineContainer) return;
    
    // Sort disasters by time (newest first) and take last 24 hours
    const recentDisasters = disasterData
        .sort((a, b) => new Date(b.time) - new Date(a.time))
        .slice(0, 8);
    
    timelineContainer.innerHTML = recentDisasters.map(disaster => {
        const time = new Date(disaster.time);
        const timeStr = time.toLocaleTimeString('id-ID', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        
        return `
            <div class="timeline-item" onclick="focusOnDisaster(${disaster.id})">
                <div class="timeline-time">${timeStr}</div>
                <div class="timeline-icon ${disaster.type}">
                    <i class="fas ${getDisasterIcon(disaster.type)}"></i>
                </div>
                <div class="timeline-content">
                    <div class="timeline-title">${disaster.location}</div>
                    <div class="timeline-desc">${disaster.type.charAt(0).toUpperCase() + disaster.type.slice(1)} - ${disaster.status}</div>
                </div>
            </div>
        `;
    }).join('');
}

// Utility function for notifications
function showNotification(message, type = 'info', duration = 3000) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: var(--shadow-lg);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px;">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'times-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, duration);
}

// Global function for popup buttons
window.showDisasterModal = (id) => {
    showDisasterModal(id);
};

// Make functions available globally
window.centerMap = centerMap;
window.toggleFullscreen = toggleFullscreen;
window.refreshData = refreshData;
window.closeModal = closeModal;
window.closeAlert = closeAlert;
window.shareDisaster = shareDisaster;