(function () {
    const api = window.SubwayBuilderAPI;
    const LOG = '[Antalya Mod]';
    if (!api) { console.error(LOG, 'SubwayBuilderAPI not found!'); return; }

    const t = api.utils.i18n.create({
        en: {
            description: 'Build the metro Turkey\'s top beach resort city deserves, from Konyaalti to the airport and Kundu.',
            notification: 'Welcome to Antalya!\n\nIf the map is blank, make sure run_mac-linux.sh (or run_windows.bat) is running from the mod folder. Keep the terminal window open, then restart the game.\n\nPress Ctrl + Shift + R (Cmd + Option + R on Mac) from the main menu to load mods.\n\nEnjoy!'
        },
        fr: {
            description: 'Construisez le metro que merite la premiere destination balneaire de Turquie, de Konyaalti a l\'aeroport et Kundu.',
            notification: 'Bienvenue a Antalya !\n\nSi la carte est vide, verifiez que run_mac-linux.sh (ou run_windows.bat) tourne depuis le dossier du mod. Gardez le terminal ouvert, puis redemarrez le jeu.\n\nUtilisez Ctrl + Shift + R (Cmd + Option + R sur Mac) depuis le menu principal.\n\nBon jeu !'
        }
    });

    api.registerCity({
        name: 'Antalya',
        code: 'ANT',
        description: t('description'),
        population: 1527964,
        initialViewState: { zoom: 11, latitude: 36.8969, longitude: 30.7133, bearing: 0 }
    });

    api.cities.registerTab({ id: 'turkey-ant', label: 'Turkiye', cityCodes: ['ANT'] });

    api.map.setTileURLOverride({
        cityCode: 'ANT',
        tilesUrl: 'http://127.0.0.1:8080/ANT/{z}/{x}/{y}.mvt',
        foundationTilesUrl: 'http://127.0.0.1:8080/ANT_foundations/{z}/{x}/{y}.mvt',
        maxZoom: 15
    });

    api.cities.setCityDataFiles('ANT', {
        buildingsIndex: '/data/ANT/buildings_index.bin.gz',
        demandData: '/data/ANT/demand_data.json.gz',
        roads: '/data/ANT/roads.geojson.gz',
        runwaysTaxiways: '/data/ANT/runways_taxiways.geojson.gz',
        oceanDepthIndex: '/data/ANT/ocean_depth_index.json.gz',
        oceanDepthContours: '/data/ANT/ocean_depth_index_contours.json.gz'
    });

    api.map.setLayerOverride({
        layerId: 'parks-large',
        sourceLayer: 'landuse',
        filter: ['in', ['get', 'kind'], ['literal',
            ['park','garden','nature_reserve','grass','cemetery','golf_course',
             'forest','wood','meadow','village_green','recreation_ground','pitch','zoo','allotments']]]
    });

    api.map.setLayerOverride({
        layerId: 'airports',
        sourceLayer: 'landuse',
        filter: ['==', ['get', 'kind'], 'aerodrome']
    });

    api.hooks.onCityLoad(function(cityCode) {
        if (cityCode === 'ANT') api.ui.showNotification(t('notification'), 'info');
    });

    console.log(LOG, 'Antalya mod loaded successfully!');
})();
