ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([-104.442325, 39.746556, -104.437309, 39.749337]);
var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleSatellite_1 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Curb1100_2 = new ol.format.GeoJSON();
var features_Curb1100_2 = format_Curb1100_2.readFeatures(json_Curb1100_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Curb1100_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Curb1100_2.addFeatures(features_Curb1100_2);
var lyr_Curb1100_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Curb1100_2, 
                style: style_Curb1100_2,
                popuplayertitle: 'Curb 1-100 ',
                interactive: true,
                title: '<img src="styles/legend/Curb1100_2.png" /> Curb 1-100 '
            });
var format_Curb101228_3 = new ol.format.GeoJSON();
var features_Curb101228_3 = format_Curb101228_3.readFeatures(json_Curb101228_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Curb101228_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Curb101228_3.addFeatures(features_Curb101228_3);
var lyr_Curb101228_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Curb101228_3, 
                style: style_Curb101228_3,
                popuplayertitle: 'Curb 101-228',
                interactive: true,
                title: '<img src="styles/legend/Curb101228_3.png" /> Curb 101-228'
            });
var format_Sidewalk501585_4 = new ol.format.GeoJSON();
var features_Sidewalk501585_4 = format_Sidewalk501585_4.readFeatures(json_Sidewalk501585_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Sidewalk501585_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sidewalk501585_4.addFeatures(features_Sidewalk501585_4);
var lyr_Sidewalk501585_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sidewalk501585_4, 
                style: style_Sidewalk501585_4,
                popuplayertitle: 'Sidewalk 501-585',
                interactive: true,
                title: '<img src="styles/legend/Sidewalk501585_4.png" /> Sidewalk 501-585'
            });
var format_Sidewalk401500_5 = new ol.format.GeoJSON();
var features_Sidewalk401500_5 = format_Sidewalk401500_5.readFeatures(json_Sidewalk401500_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Sidewalk401500_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sidewalk401500_5.addFeatures(features_Sidewalk401500_5);
var lyr_Sidewalk401500_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sidewalk401500_5, 
                style: style_Sidewalk401500_5,
                popuplayertitle: 'Sidewalk 401-500',
                interactive: true,
                title: '<img src="styles/legend/Sidewalk401500_5.png" /> Sidewalk 401-500'
            });
var format_Sidewalk301400_6 = new ol.format.GeoJSON();
var features_Sidewalk301400_6 = format_Sidewalk301400_6.readFeatures(json_Sidewalk301400_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Sidewalk301400_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sidewalk301400_6.addFeatures(features_Sidewalk301400_6);
var lyr_Sidewalk301400_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sidewalk301400_6, 
                style: style_Sidewalk301400_6,
                popuplayertitle: 'Sidewalk 301-400',
                interactive: true,
                title: '<img src="styles/legend/Sidewalk301400_6.png" /> Sidewalk 301-400'
            });
var format_Sidewalk201300_7 = new ol.format.GeoJSON();
var features_Sidewalk201300_7 = format_Sidewalk201300_7.readFeatures(json_Sidewalk201300_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Sidewalk201300_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sidewalk201300_7.addFeatures(features_Sidewalk201300_7);
var lyr_Sidewalk201300_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sidewalk201300_7, 
                style: style_Sidewalk201300_7,
                popuplayertitle: 'Sidewalk 201-300',
                interactive: true,
                title: '<img src="styles/legend/Sidewalk201300_7.png" /> Sidewalk 201-300'
            });
var format_Sidewalk101200_8 = new ol.format.GeoJSON();
var features_Sidewalk101200_8 = format_Sidewalk101200_8.readFeatures(json_Sidewalk101200_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Sidewalk101200_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sidewalk101200_8.addFeatures(features_Sidewalk101200_8);
var lyr_Sidewalk101200_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sidewalk101200_8, 
                style: style_Sidewalk101200_8,
                popuplayertitle: 'Sidewalk 101-200',
                interactive: true,
                title: '<img src="styles/legend/Sidewalk101200_8.png" /> Sidewalk 101-200'
            });
var format_Sidewalk1100_9 = new ol.format.GeoJSON();
var features_Sidewalk1100_9 = format_Sidewalk1100_9.readFeatures(json_Sidewalk1100_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Sidewalk1100_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sidewalk1100_9.addFeatures(features_Sidewalk1100_9);
var lyr_Sidewalk1100_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sidewalk1100_9, 
                style: style_Sidewalk1100_9,
                popuplayertitle: 'Sidewalk 1-100',
                interactive: true,
                title: '<img src="styles/legend/Sidewalk1100_9.png" /> Sidewalk 1-100'
            });
var format_Driveway301399_10 = new ol.format.GeoJSON();
var features_Driveway301399_10 = format_Driveway301399_10.readFeatures(json_Driveway301399_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Driveway301399_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Driveway301399_10.addFeatures(features_Driveway301399_10);
var lyr_Driveway301399_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Driveway301399_10, 
                style: style_Driveway301399_10,
                popuplayertitle: 'Driveway 301-399',
                interactive: true,
                title: '<img src="styles/legend/Driveway301399_10.png" /> Driveway 301-399'
            });
var format_Driveway201300_11 = new ol.format.GeoJSON();
var features_Driveway201300_11 = format_Driveway201300_11.readFeatures(json_Driveway201300_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Driveway201300_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Driveway201300_11.addFeatures(features_Driveway201300_11);
var lyr_Driveway201300_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Driveway201300_11, 
                style: style_Driveway201300_11,
                popuplayertitle: 'Driveway 201-300',
                interactive: true,
                title: '<img src="styles/legend/Driveway201300_11.png" /> Driveway 201-300'
            });
var format_Driveway101200_12 = new ol.format.GeoJSON();
var features_Driveway101200_12 = format_Driveway101200_12.readFeatures(json_Driveway101200_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Driveway101200_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Driveway101200_12.addFeatures(features_Driveway101200_12);
var lyr_Driveway101200_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Driveway101200_12, 
                style: style_Driveway101200_12,
                popuplayertitle: 'Driveway 101-200',
                interactive: true,
                title: '<img src="styles/legend/Driveway101200_12.png" /> Driveway 101-200'
            });
var format_Driveway1100_13 = new ol.format.GeoJSON();
var features_Driveway1100_13 = format_Driveway1100_13.readFeatures(json_Driveway1100_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_Driveway1100_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Driveway1100_13.addFeatures(features_Driveway1100_13);
var lyr_Driveway1100_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Driveway1100_13, 
                style: style_Driveway1100_13,
                popuplayertitle: 'Driveway 1-100',
                interactive: true,
                title: '<img src="styles/legend/Driveway1100_13.png" /> Driveway 1-100'
            });
var group_Driveway = new ol.layer.Group({
                                layers: [lyr_Driveway301399_10,lyr_Driveway201300_11,lyr_Driveway101200_12,lyr_Driveway1100_13,],
                                fold: 'open',
                                title: 'Driveway'});
var group_Sidewalk = new ol.layer.Group({
                                layers: [lyr_Sidewalk501585_4,lyr_Sidewalk401500_5,lyr_Sidewalk301400_6,lyr_Sidewalk201300_7,lyr_Sidewalk101200_8,lyr_Sidewalk1100_9,],
                                fold: 'close',
                                title: 'Sidewalk'});
var group_Curb = new ol.layer.Group({
                                layers: [lyr_Curb1100_2,lyr_Curb101228_3,],
                                fold: 'close',
                                title: 'Curb'});

lyr_GoogleHybrid_0.setVisible(true);lyr_GoogleSatellite_1.setVisible(true);lyr_Curb1100_2.setVisible(true);lyr_Curb101228_3.setVisible(true);lyr_Sidewalk501585_4.setVisible(true);lyr_Sidewalk401500_5.setVisible(true);lyr_Sidewalk301400_6.setVisible(true);lyr_Sidewalk201300_7.setVisible(true);lyr_Sidewalk101200_8.setVisible(true);lyr_Sidewalk1100_9.setVisible(true);lyr_Driveway301399_10.setVisible(true);lyr_Driveway201300_11.setVisible(true);lyr_Driveway101200_12.setVisible(true);lyr_Driveway1100_13.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_GoogleSatellite_1,group_Curb,group_Sidewalk,group_Driveway];
lyr_Curb1100_2.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Curb101228_3.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Sidewalk501585_4.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Sidewalk401500_5.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Sidewalk301400_6.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Sidewalk201300_7.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Sidewalk101200_8.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Sidewalk1100_9.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Driveway301399_10.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Driveway201300_11.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Driveway101200_12.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Driveway1100_13.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'Name': 'Name', 'Date': 'Date', 'Time': 'Time', 'Lon': 'Lon', 'Lat': 'Lat', 'Altitude': 'Altitude', 'North': 'North', 'Azimuth': 'Azimuth', 'Cam. Maker': 'Cam. Maker', 'Cam. Model': 'Cam. Model', 'Title': 'Title', 'Comment': 'Comment', 'Path': 'Path', 'RelPath': 'RelPath', 'Timestamp': 'Timestamp', 'Images': 'Images', 'Link': 'Link', 'Description': 'Description', });
lyr_Curb1100_2.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_Curb101228_3.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_Sidewalk501585_4.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_Sidewalk401500_5.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_Sidewalk301400_6.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_Sidewalk201300_7.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_Sidewalk101200_8.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_Sidewalk1100_9.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_Driveway301399_10.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_Driveway201300_11.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_Driveway101200_12.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'TextEdit', 'Link': 'TextEdit', 'Description': 'TextEdit', });
lyr_Driveway1100_13.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'Name': 'TextEdit', 'Date': 'DateTime', 'Time': 'TextEdit', 'Lon': 'TextEdit', 'Lat': 'TextEdit', 'Altitude': 'TextEdit', 'North': 'TextEdit', 'Azimuth': 'TextEdit', 'Cam. Maker': 'TextEdit', 'Cam. Model': 'TextEdit', 'Title': 'TextEdit', 'Comment': 'TextEdit', 'Path': 'TextEdit', 'RelPath': 'TextEdit', 'Timestamp': 'DateTime', 'Images': 'ExternalResource', 'Link': 'ExternalResource', 'Description': 'TextEdit', });
lyr_Curb1100_2.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_Curb101228_3.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_Sidewalk501585_4.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_Sidewalk401500_5.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_Sidewalk301400_6.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_Sidewalk201300_7.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_Sidewalk101200_8.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_Sidewalk1100_9.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_Driveway301399_10.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_Driveway201300_11.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_Driveway101200_12.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'Name': 'no label', 'Date': 'no label', 'Time': 'no label', 'Lon': 'no label', 'Lat': 'no label', 'Altitude': 'no label', 'North': 'no label', 'Azimuth': 'no label', 'Cam. Maker': 'no label', 'Cam. Model': 'no label', 'Title': 'no label', 'Comment': 'no label', 'Path': 'no label', 'RelPath': 'no label', 'Timestamp': 'no label', 'Images': 'no label', 'Link': 'no label', 'Description': 'no label', });
lyr_Driveway1100_13.set('fieldLabels', {'fid': 'hidden field', 'ID': 'hidden field', 'Name': 'inline label - always visible', 'Date': 'inline label - visible with data', 'Time': 'inline label - visible with data', 'Lon': 'hidden field', 'Lat': 'hidden field', 'Altitude': 'hidden field', 'North': 'hidden field', 'Azimuth': 'hidden field', 'Cam. Maker': 'hidden field', 'Cam. Model': 'hidden field', 'Title': 'hidden field', 'Comment': 'hidden field', 'Path': 'hidden field', 'RelPath': 'hidden field', 'Timestamp': 'hidden field', 'Images': 'no label', 'Link': 'inline label - always visible', 'Description': 'hidden field', });
lyr_Driveway1100_13.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});