var wms_layers = [];

var format_censo_2023_0 = new ol.format.GeoJSON();
var features_censo_2023_0 = format_censo_2023_0.readFeatures(json_censo_2023_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_censo_2023_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_censo_2023_0.addFeatures(features_censo_2023_0);
var lyr_censo_2023_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_censo_2023_0, 
                style: style_censo_2023_0,
                popuplayertitle: 'censo_2023',
                interactive: true,
    title: 'censo_2023<br />\
    <img src="styles/legend/censo_2023_0_0.png" /> 0 - 50<br />\
    <img src="styles/legend/censo_2023_0_1.png" /> 50 - 200<br />\
    <img src="styles/legend/censo_2023_0_2.png" /> 200 - 3009<br />' });
var format_RC_CB_Vias_1 = new ol.format.GeoJSON();
var features_RC_CB_Vias_1 = format_RC_CB_Vias_1.readFeatures(json_RC_CB_Vias_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RC_CB_Vias_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RC_CB_Vias_1.addFeatures(features_RC_CB_Vias_1);
var lyr_RC_CB_Vias_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RC_CB_Vias_1, 
                style: style_RC_CB_Vias_1,
                popuplayertitle: 'RC_CB_Vias',
                interactive: true,
                title: '<img src="styles/legend/RC_CB_Vias_1.png" /> RC_CB_Vias'
            });
var format_PuntosparadepositarmaterialesreciclablesMunicipios_2 = new ol.format.GeoJSON();
var features_PuntosparadepositarmaterialesreciclablesMunicipios_2 = format_PuntosparadepositarmaterialesreciclablesMunicipios_2.readFeatures(json_PuntosparadepositarmaterialesreciclablesMunicipios_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PuntosparadepositarmaterialesreciclablesMunicipios_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PuntosparadepositarmaterialesreciclablesMunicipios_2.addFeatures(features_PuntosparadepositarmaterialesreciclablesMunicipios_2);
var lyr_PuntosparadepositarmaterialesreciclablesMunicipios_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PuntosparadepositarmaterialesreciclablesMunicipios_2, 
                style: style_PuntosparadepositarmaterialesreciclablesMunicipios_2,
                popuplayertitle: 'Puntos para depositar materiales reciclables ♻️ — Municipios',
                interactive: true,
                title: '<img src="styles/legend/PuntosparadepositarmaterialesreciclablesMunicipios_2.png" /> Puntos para depositar materiales reciclables ♻️ — Municipios'
            });
var format_puntoslineadebase_3 = new ol.format.GeoJSON();
var features_puntoslineadebase_3 = format_puntoslineadebase_3.readFeatures(json_puntoslineadebase_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_puntoslineadebase_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_puntoslineadebase_3.addFeatures(features_puntoslineadebase_3);
var lyr_puntoslineadebase_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_puntoslineadebase_3, 
                style: style_puntoslineadebase_3,
                popuplayertitle: 'puntos linea de base',
                interactive: true,
                title: '<img src="styles/legend/puntoslineadebase_3.png" /> puntos linea de base'
            });
var format_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4 = new ol.format.GeoJSON();
var features_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4 = format_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4.readFeatures(json_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4.addFeatures(features_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4);
var lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4, 
                style: style_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4,
                popuplayertitle: 'Puntos para depositar materiales reciclables ♻️ — Islas de reciclables',
                interactive: true,
                title: '<img src="styles/legend/PuntosparadepositarmaterialesreciclablesIslasdereciclables_4.png" /> Puntos para depositar materiales reciclables ♻️ — Islas de reciclables'
            });
var format_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5 = new ol.format.GeoJSON();
var features_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5 = format_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5.readFeatures(json_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5.addFeatures(features_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5);
var lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5, 
                style: style_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5,
                popuplayertitle: 'Puntos para depositar materiales reciclables ♻️ — Envases de plástico, vidrio y latas',
                interactive: true,
                title: '<img src="styles/legend/PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5.png" /> Puntos para depositar materiales reciclables ♻️ — Envases de plástico, vidrio y latas'
            });
var format_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6 = new ol.format.GeoJSON();
var features_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6 = format_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6.readFeatures(json_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6.addFeatures(features_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6);
var lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6, 
                style: style_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6,
                popuplayertitle: 'Puntos para depositar materiales reciclables ♻️ — Puntos de entrega voluntaria de reciclables_',
                interactive: true,
                title: '<img src="styles/legend/PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6.png" /> Puntos para depositar materiales reciclables ♻️ — Puntos de entrega voluntaria de reciclables_'
            });
var group_capalocal = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'capa local'});

lyr_censo_2023_0.setVisible(true);lyr_RC_CB_Vias_1.setVisible(true);lyr_PuntosparadepositarmaterialesreciclablesMunicipios_2.setVisible(true);lyr_puntoslineadebase_3.setVisible(true);lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4.setVisible(true);lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5.setVisible(true);lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6.setVisible(true);
var layersList = [lyr_censo_2023_0,lyr_RC_CB_Vias_1,lyr_PuntosparadepositarmaterialesreciclablesMunicipios_2,lyr_puntoslineadebase_3,lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4,lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5,lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6];
lyr_censo_2023_0.set('fieldAliases', {'id': 'id', 'fid': 'fid', 'area': 'area', 'perimetro': 'perimetro', 'x_cen': 'x_cen', 'y_cen': 'y_cen', 'depto': 'depto', 'secc': 'secc', 'seg': 'seg', 'zona': 'zona', 'codsecc': 'codsecc', 'codseg': 'codseg', 'codcomp': 'codcomp', 'codloc': 'codloc', 'cdepto_iso': 'cdepto_iso', 'cloc_iso': 'cloc_iso', 'nomdepto': 'nomdepto', 'nomloc': 'nomloc', 'viv_tot_23': 'viv_tot_23', 'pob_tot_23': 'pob_tot_23', 'pob_tot_ho': 'pob_tot_ho', 'pob_tot_mu': 'pob_tot_mu', 'area_km2': 'area_km2', 'area_ha': 'area_ha', 'POB/HA': 'POB/HA', });
lyr_RC_CB_Vias_1.set('fieldAliases', {'nom_calle': 'nom_calle', 'cod_depto': 'cod_depto', 'cod_locali': 'cod_locali', 'gid': 'gid', 'cab_desde_': 'cab_desde_', 'cab_hasta_': 'cab_hasta_', 'cab_desd_1': 'cab_desd_1', 'cab_hast_1': 'cab_hast_1', 'sentido_nu': 'sentido_nu', 'cod_nombre': 'cod_nombre', });
lyr_PuntosparadepositarmaterialesreciclablesMunicipios_2.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_puntoslineadebase_3.set('fieldAliases', {'id': 'id', 'NOMBRE': 'NOMBRE', });
lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'nombre': 'nombre', 'descripci__n': 'descripci__n', });
lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5.set('fieldAliases', {'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_censo_2023_0.set('fieldImages', {'id': 'Range', 'fid': 'TextEdit', 'area': 'TextEdit', 'perimetro': 'TextEdit', 'x_cen': 'TextEdit', 'y_cen': 'TextEdit', 'depto': 'TextEdit', 'secc': 'TextEdit', 'seg': 'TextEdit', 'zona': 'TextEdit', 'codsecc': 'TextEdit', 'codseg': 'TextEdit', 'codcomp': 'TextEdit', 'codloc': 'TextEdit', 'cdepto_iso': 'TextEdit', 'cloc_iso': 'TextEdit', 'nomdepto': 'TextEdit', 'nomloc': 'TextEdit', 'viv_tot_23': 'TextEdit', 'pob_tot_23': 'TextEdit', 'pob_tot_ho': 'TextEdit', 'pob_tot_mu': 'TextEdit', 'area_km2': 'TextEdit', 'area_ha': 'TextEdit', 'POB/HA': 'Range', });
lyr_RC_CB_Vias_1.set('fieldImages', {'nom_calle': 'TextEdit', 'cod_depto': 'TextEdit', 'cod_locali': 'TextEdit', 'gid': 'TextEdit', 'cab_desde_': 'TextEdit', 'cab_hasta_': 'TextEdit', 'cab_desd_1': 'TextEdit', 'cab_hast_1': 'TextEdit', 'sentido_nu': 'TextEdit', 'cod_nombre': 'TextEdit', });
lyr_PuntosparadepositarmaterialesreciclablesMunicipios_2.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_puntoslineadebase_3.set('fieldImages', {'id': 'TextEdit', 'NOMBRE': 'TextEdit', });
lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'nombre': 'TextEdit', 'descripci__n': 'TextEdit', });
lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5.set('fieldImages', {'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6.set('fieldImages', {'Name': 'TextEdit', 'descriptio': '', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMo': '', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_censo_2023_0.set('fieldLabels', {'id': 'no label', 'fid': 'no label', 'area': 'no label', 'perimetro': 'no label', 'x_cen': 'no label', 'y_cen': 'no label', 'depto': 'no label', 'secc': 'no label', 'seg': 'no label', 'zona': 'no label', 'codsecc': 'no label', 'codseg': 'no label', 'codcomp': 'no label', 'codloc': 'no label', 'cdepto_iso': 'no label', 'cloc_iso': 'no label', 'nomdepto': 'no label', 'nomloc': 'no label', 'viv_tot_23': 'no label', 'pob_tot_23': 'no label', 'pob_tot_ho': 'no label', 'pob_tot_mu': 'no label', 'area_km2': 'no label', 'area_ha': 'no label', 'POB/HA': 'no label', });
lyr_RC_CB_Vias_1.set('fieldLabels', {'nom_calle': 'no label', 'cod_depto': 'no label', 'cod_locali': 'no label', 'gid': 'no label', 'cab_desde_': 'no label', 'cab_hasta_': 'no label', 'cab_desd_1': 'no label', 'cab_hast_1': 'no label', 'sentido_nu': 'no label', 'cod_nombre': 'no label', });
lyr_PuntosparadepositarmaterialesreciclablesMunicipios_2.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_puntoslineadebase_3.set('fieldLabels', {'id': 'no label', 'NOMBRE': 'no label', });
lyr_PuntosparadepositarmaterialesreciclablesIslasdereciclables_4.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'nombre': 'no label', 'descripci__n': 'no label', });
lyr_PuntosparadepositarmaterialesreciclablesEnvasesdeplsticovidrioylatas_5.set('fieldLabels', {'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6.set('fieldLabels', {'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_PuntosparadepositarmaterialesreciclablesPuntosdeentregavoluntariadereciclables__6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});