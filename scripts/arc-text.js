
const ARC_PHRASE = 'FRESH\u00A0\u00A0\u2022\u00A0\u00A0HOT\u00A0\u00A0\u2022\u00A0\u00A0FAST\u00A0\u00A0\u2022\u00A0\u00A0DELIVERED\u00A0\u00A0\u2022\u00A0\u00A0';
const ARC_SPEED = 60;  

const heroFrame = document.querySelector('.js-hero-frame');
const arcSvg = document.querySelector('.js-arc-svg');
const arcPath = document.getElementById('arc-path');
const arcText = document.getElementById('arc-text');
const arcTextPath = document.getElementById('arc-textpath');
const arcToggle = document.getElementById('arc-toggle');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let arcPeriod = 400;              
let arcPaused = prefersReducedMotion;
let arcElapsed = 0;               
let arcLastTime = null;


function drawArc() {
  const width = heroFrame.clientWidth;

  if (width === 0) {
    return;
  }

  const fontSize = width < 560 ? 15 : 22;
  const edge = fontSize + 10;               
  const leftX = edge;
  const rightX = width - edge;

  const radiusX = (rightX - leftX) / 2;    
  const radiusY = radiusX * 0.4;            
  const topY = fontSize + 10;               
  const domeBaseY = topY + radiusY;         


  heroFrame.style.paddingTop = `${Math.round(domeBaseY + 24)}px`;

  const height = heroFrame.clientHeight;
  const bottomY = Math.max(height - 8, domeBaseY + 40);   

  arcSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);

  
  arcPath.setAttribute(
    'd',
    `M ${leftX} ${bottomY} L ${leftX} ${domeBaseY} A ${radiusX} ${radiusY} 0 0 1 ${rightX} ${domeBaseY} L ${rightX} ${bottomY}`
  );

  arcText.style.fontSize = `${fontSize}px`;

  
  arcTextPath.textContent = ARC_PHRASE;
  const measured = arcTextPath.getComputedTextLength();
  arcPeriod = measured > 50 ? measured : 400;   

  
  const copies = Math.ceil(arcPath.getTotalLength() / arcPeriod) + 1;
  arcTextPath.textContent = ARC_PHRASE.repeat(copies);

  setArcOffset();
}


function setArcOffset() {
  const offset = ((arcElapsed * ARC_SPEED) % arcPeriod) - arcPeriod;
  arcTextPath.setAttribute('startOffset', offset);
}

function arcFrame(time) {
  if (arcLastTime !== null && !arcPaused) {
    arcElapsed += (time - arcLastTime) / 1000;
  }
  arcLastTime = time;

  setArcOffset();
  requestAnimationFrame(arcFrame);
}

function updateToggleLabel() {
  arcToggle.textContent = arcPaused ? 'Play animation' : 'Pause animation';
}

arcToggle.addEventListener('click', () => {
  arcPaused = !arcPaused;
  updateToggleLabel();
});

let arcRedrawQueued = false;

function queueArcRedraw() {
  if (arcRedrawQueued) {
    return;
  }

  arcRedrawQueued = true;
  requestAnimationFrame(() => {
    arcRedrawQueued = false;
    drawArc();
  });
}

function startArcText() {
  drawArc();
  updateToggleLabel();
  requestAnimationFrame(arcFrame);

  if ('ResizeObserver' in window) {
    new ResizeObserver(queueArcRedraw).observe(heroFrame);
  } else {
    window.addEventListener('resize', queueArcRedraw);
  }
}

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(startArcText);
} else {
  startArcText();
}