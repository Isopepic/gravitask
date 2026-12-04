// Author: Ismaël
// Written with an LLM (Claude): the gauge (COOK_LEVELS, drawGauge).

function loadCook() {
    const ticket = localStorage.getItem('ticket');
    apiPost('api/cook.php', { ticket: ticket }, function (result) {
        showCook(result.score, result.face);
    }, function (error) {
        console.error(error);
    });
}



function showCook(score, face) {
    const obj = document.getElementById('cookometerMessage');
    obj.textContent = Math.round(score) + ' - ' + COOK_LEVELS[face].comment;
    drawGauge(score);

    drawFace(face);
}

function drawFace(face) {
      const faces = ['😎','😁','🫣','🫠'];
      document.getElementById('cookometerEmojis').innerHTML = faces[face];
  }

// Same thresholds as faceFor() in api/cook.php.
const GAUGE_MAX = 120;
const COOK_LEVELS = [
    { from: 0, to: 20, color: '#6a9f6a', comment: 'Chilling' },
    { from: 20, to: 50, color: '#e0b84c', comment: 'Simmering' },
    { from: 50, to: 90, color: '#dd8243', comment: 'Getting cooked' },
    { from: 90, to: GAUGE_MAX, color: '#b8453a', comment: 'Fully cooked' }
];

function drawGauge(score) {
    let gauge = document.getElementById('cook-gauge');
    if (!gauge) {
        gauge = document.createElement('div');
        gauge.id = 'cook-gauge';
        gauge.style.cssText = 'position:relative;display:flex;height:14px;margin:8px 0;';
        COOK_LEVELS.forEach(function (level) {
            const part = document.createElement('div');
            part.style.flex = level.to - level.from;
            part.style.background = level.color;
            gauge.appendChild(part);
        });
        const marker = document.createElement('div');
        marker.id = 'cook-marker';
        marker.style.cssText = 'position:absolute;top:-4px;width:4px;height:22px;margin-left:-2px;background:#2b211c;';
        gauge.appendChild(marker);
        document.getElementById('cookometerMessage').before(gauge);
    }
    const percent = Math.min(score / GAUGE_MAX, 1) * 100;
    document.getElementById('cook-marker').style.left = percent + '%';
}
