var red = document.getElementById('red');
var yellow = document.getElementById('yellow');
var green = document.getElementById('green');

var car = document.getElementById('car-svg');
var carPosition = 0;
var carInterval = null;
var currentLight = 'red'; 

function setLight(color) {
  red.className = 'light';
  yellow.className = 'light';
  green.className = 'light';

  if (color === 'red') red.classList.add('active-red');
  if (color === 'yellow') yellow.classList.add('active-yellow');
  if (color === 'green') green.classList.add('active-green');

  currentLight = color; 
}

function startSignal() {
  setLight('green');
  setTimeout(() => {
    setLight('yellow'); 
    setTimeout(() => {
      setLight('red');  
      setTimeout(startSignal, 3000); 
    }, 2000);
  }, 5000);
}
startSignal();

function startCar() {

  if (currentLight === 'red') {
    alert("🚨 You crossed on RED light! Fine: Rs. 2000");
    return;
  }

  if (carInterval) return; // 

  carInterval = setInterval(() => {
    carPosition += 5;
    car.style.left = carPosition + 'px';

    if (currentLight === 'red') {
  alert('🚨 Red light crossed! Fine: Rs. 2000');
  stopCar();
}


    if (carPosition > window.innerWidth) {
      stopCar(); 
    }
  }, 50);
}

function stopCar() {
  clearInterval(carInterval);
  carInterval = null;
}


