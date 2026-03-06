var size = 0;
var placement = 'point';

var style_censo_2023_0 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("POB/HA");
    var labelFont = "9.1px \'Mongolian Baiti\', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'point';
    if (feature.get("POB/HA") !== null) {
        labelText = String(feature.get("POB/HA"));
    }
    if (value >= 0.000000 && value <= 50.000000) {
            style = [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(205,255,205,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 50.000000 && value <= 200.000000) {
            style = [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(254,255,225,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    } else if (value >= 200.000000 && value <= 3009.000000) {
            style = [ new ol.style.Style({
        fill: new ol.style.Fill({color: 'rgba(250,185,200,1.0)'}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })]
                    };

    return style;
};
