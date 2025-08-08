function showPopup(id) {
  const popup = document.getElementById(id);
  if (popup) {
    popup.style.display = "block";
  }
}


function closePopup(id) {
  const popup = document.getElementById(id);
  if (popup) {
    popup.style.display = "none";
  }
}


window.addEventListener("load", function () {

  if (window.cursoreffects) {
    new cursoreffects.ghostCursor();
  }

  if (typeof imageMapResize === "function") {
    imageMapResize();
  }
});

$('#brainImage').mapster({
  fillColor: 'ff0000',       
  fillOpacity: 0.4,
  stroke: true,
  strokeColor: '000000',
  strokeWidth: 2,
  mapKey: 'alt',
  singleSelect: true,
  showToolTip: false,

  render_highlight: {
    fill: true,
    fillColor: '00ffcc',      
    fillOpacity: 0.5,
    stroke: true,
    strokeColor: '000000',
    strokeWidth: 1
  },

  render_select: {
    fill: true,
    fillColor: 'ff0000',    
    fillOpacity: 0.4,
    stroke: true,
    strokeColor: '000000',
    strokeWidth: 2
  },

  onClick: function () {
    return false;
  }

});
