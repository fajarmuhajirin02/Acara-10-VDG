var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_acara10qgis_1 = new ol.format.GeoJSON();
var features_acara10qgis_1 = format_acara10qgis_1.readFeatures(json_acara10qgis_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_acara10qgis_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_acara10qgis_1.addFeatures(features_acara10qgis_1);
var lyr_acara10qgis_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_acara10qgis_1, 
                style: style_acara10qgis_1,
                popuplayertitle: 'acara 10 qgis',
                interactive: true,
    title: 'acara 10 qgis<br />\
    <img src="styles/legend/acara10qgis_1_0.png" /> Air Raja<br />\
    <img src="styles/legend/acara10qgis_1_1.png" /> Baloi Indah<br />\
    <img src="styles/legend/acara10qgis_1_2.png" /> Baloi Permai<br />\
    <img src="styles/legend/acara10qgis_1_3.png" /> Batu Besar<br />\
    <img src="styles/legend/acara10qgis_1_4.png" /> Batu Legong<br />\
    <img src="styles/legend/acara10qgis_1_5.png" /> Batu Merah<br />\
    <img src="styles/legend/acara10qgis_1_6.png" /> Batu Selicin<br />\
    <img src="styles/legend/acara10qgis_1_7.png" /> Belian<br />\
    <img src="styles/legend/acara10qgis_1_8.png" /> Bengkong Indah<br />\
    <img src="styles/legend/acara10qgis_1_9.png" /> Bengkong Laut<br />\
    <img src="styles/legend/acara10qgis_1_10.png" /> Bukit Tempayan<br />\
    <img src="styles/legend/acara10qgis_1_11.png" /> Bulang Lintang<br />\
    <img src="styles/legend/acara10qgis_1_12.png" /> Buliang<br />\
    <img src="styles/legend/acara10qgis_1_13.png" /> Duriangkang<br />\
    <img src="styles/legend/acara10qgis_1_14.png" /> Galang Baru<br />\
    <img src="styles/legend/acara10qgis_1_15.png" /> Kabil<br />\
    <img src="styles/legend/acara10qgis_1_16.png" /> Kampung Pelita<br />\
    <img src="styles/legend/acara10qgis_1_17.png" /> Kampung Seraya<br />\
    <img src="styles/legend/acara10qgis_1_18.png" /> Karas<br />\
    <img src="styles/legend/acara10qgis_1_19.png" /> Kasu<br />\
    <img src="styles/legend/acara10qgis_1_20.png" /> Kibing<br />\
    <img src="styles/legend/acara10qgis_1_21.png" /> Lubuk Baja Kota<br />\
    <img src="styles/legend/acara10qgis_1_22.png" /> Mangsang<br />\
    <img src="styles/legend/acara10qgis_1_23.png" /> Muka Kuning<br />\
    <img src="styles/legend/acara10qgis_1_24.png" /> Ngenang<br />\
    <img src="styles/legend/acara10qgis_1_25.png" /> Pantai Gelam<br />\
    <img src="styles/legend/acara10qgis_1_26.png" /> Patam Lestari<br />\
    <img src="styles/legend/acara10qgis_1_27.png" /> Pecong<br />\
    <img src="styles/legend/acara10qgis_1_28.png" /> Pemping<br />\
    <img src="styles/legend/acara10qgis_1_29.png" /> Pulau Abang<br />\
    <img src="styles/legend/acara10qgis_1_30.png" /> Pulau Buluh<br />\
    <img src="styles/legend/acara10qgis_1_31.png" /> Pulau Setokok<br />\
    <img src="styles/legend/acara10qgis_1_32.png" /> Pulau Terung<br />\
    <img src="styles/legend/acara10qgis_1_33.png" /> Rempang Cate<br />\
    <img src="styles/legend/acara10qgis_1_34.png" /> Sadai<br />\
    <img src="styles/legend/acara10qgis_1_35.png" /> Sagulung Kota<br />\
    <img src="styles/legend/acara10qgis_1_36.png" /> Sambau<br />\
    <img src="styles/legend/acara10qgis_1_37.png" /> Sekanak Raya<br />\
    <img src="styles/legend/acara10qgis_1_38.png" /> Sembulang<br />\
    <img src="styles/legend/acara10qgis_1_39.png" /> Sijantung<br />\
    <img src="styles/legend/acara10qgis_1_40.png" /> Subang Mas<br />\
    <img src="styles/legend/acara10qgis_1_41.png" /> Sukajadi<br />\
    <img src="styles/legend/acara10qgis_1_42.png" /> Sungai Binti<br />\
    <img src="styles/legend/acara10qgis_1_43.png" /> Sungai Harapan<br />\
    <img src="styles/legend/acara10qgis_1_44.png" /> Sungai Jodoh<br />\
    <img src="styles/legend/acara10qgis_1_45.png" /> Sungai Langkai<br />\
    <img src="styles/legend/acara10qgis_1_46.png" /> Sungai Lekop<br />\
    <img src="styles/legend/acara10qgis_1_47.png" /> Sungai Panas<br />\
    <img src="styles/legend/acara10qgis_1_48.png" /> Sungai Pelunggut<br />\
    <img src="styles/legend/acara10qgis_1_49.png" /> Taman Baloi<br />\
    <img src="styles/legend/acara10qgis_1_50.png" /> Tanjung Buntung<br />\
    <img src="styles/legend/acara10qgis_1_51.png" /> Tanjung Piayu<br />\
    <img src="styles/legend/acara10qgis_1_52.png" /> Tanjung Pinggir<br />\
    <img src="styles/legend/acara10qgis_1_53.png" /> Tanjung Riau<br />\
    <img src="styles/legend/acara10qgis_1_54.png" /> Tanjung Sari<br />\
    <img src="styles/legend/acara10qgis_1_55.png" /> Tanjung Sengkuang<br />\
    <img src="styles/legend/acara10qgis_1_56.png" /> Tanjung Uma<br />\
    <img src="styles/legend/acara10qgis_1_57.png" /> Tanjung Uncang<br />\
    <img src="styles/legend/acara10qgis_1_58.png" /> Teluk Tering<br />\
    <img src="styles/legend/acara10qgis_1_59.png" /> Tembesi<br />\
    <img src="styles/legend/acara10qgis_1_60.png" /> Temoyong<br />\
    <img src="styles/legend/acara10qgis_1_61.png" /> Tiban Baru<br />\
    <img src="styles/legend/acara10qgis_1_62.png" /> Tiban Indah<br />\
    <img src="styles/legend/acara10qgis_1_63.png" /> Tiban Lama<br />\
    <img src="styles/legend/acara10qgis_1_64.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_acara10qgis_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_acara10qgis_1];
lyr_acara10qgis_1.set('fieldAliases', {'NAMOBJ': 'NAMOBJ', 'FCODE': 'FCODE', 'REMARK': 'REMARK', 'METADATA': 'METADATA', 'SRS_ID': 'SRS_ID', 'KDBBPS': 'KDBBPS', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDPBPS': 'KDPBPS', 'KDPKAB': 'KDPKAB', 'KDPPUM': 'KDPPUM', 'LUASWH': 'LUASWH', 'TIPADM': 'TIPADM', 'WADMKC': 'WADMKC', 'WADMKD': 'WADMKD', 'WADMKK': 'WADMKK', 'WADMPR': 'WADMPR', 'WIADKC': 'WIADKC', 'WIADKK': 'WIADKK', 'WIADPR': 'WIADPR', 'WIADKD': 'WIADKD', 'UUPP': 'UUPP', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'kota Batam': 'kota Batam', 'kota Bat_1': 'kota Bat_1', 'kota Bat_2': 'kota Bat_2', 'kota Bat_3': 'kota Bat_3', 'kota Bat_4': 'kota Bat_4', 'kota Bat_5': 'kota Bat_5', });
lyr_acara10qgis_1.set('fieldImages', {'NAMOBJ': 'Hidden', 'FCODE': 'Hidden', 'REMARK': 'Hidden', 'METADATA': 'Hidden', 'SRS_ID': 'Hidden', 'KDBBPS': 'Hidden', 'KDCBPS': 'Hidden', 'KDCPUM': 'Hidden', 'KDEBPS': 'Hidden', 'KDEPUM': 'Hidden', 'KDPBPS': 'Hidden', 'KDPKAB': 'Hidden', 'KDPPUM': 'Hidden', 'LUASWH': 'TextEdit', 'TIPADM': 'Range', 'WADMKC': 'TextEdit', 'WADMKD': 'TextEdit', 'WADMKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADKC': 'Hidden', 'WIADKK': 'Hidden', 'WIADPR': 'Hidden', 'WIADKD': 'Hidden', 'UUPP': 'TextEdit', 'Shape_Leng': 'Hidden', 'Shape_Area': 'Hidden', 'kota Batam': 'Hidden', 'kota Bat_1': 'Hidden', 'kota Bat_2': 'Hidden', 'kota Bat_3': 'Hidden', 'kota Bat_4': 'Hidden', 'kota Bat_5': 'Hidden', });
lyr_acara10qgis_1.set('fieldLabels', {'LUASWH': 'header label - visible with data', 'TIPADM': 'header label - visible with data', 'WADMKC': 'header label - visible with data', 'WADMKD': 'header label - visible with data', 'WADMKK': 'header label - visible with data', 'WADMPR': 'header label - visible with data', 'UUPP': 'header label - visible with data', });
lyr_acara10qgis_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});