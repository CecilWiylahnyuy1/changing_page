// --- Demo 1: dark mode toggle using classList ---
const themeBtn = document.getElementById('theme-btn');  //find a specific element on a page 

themeBtn.addEventListener('click', () => {
  // toggle() adds the class if it's missing, removes it if present
  const isDark = document.body.classList.toggle('dark-mode');  // .classlist.toggle(name) adds or remove a css class(turns a style on/off)

  // update the button label using textContent
  themeBtn.textContent = isDark ? 'Switch to light mode' : 'Toggle dark mode';   // textcontent changes the word inside an element
});

// --- Demo 2: changing text with textContent ---
const textBtn = document.getElementById('text-btn');
const message = document.getElementById('message');

const messages = [
    'Most bugs are not typos. They happen because you guessed wrong about how the code works.',
    'A bad name for something can confuse everyone who reads it later.',
    'If a system has never failed, it just has not been tested enough yet.',
    'Trying to make code fast too early often makes it messy and hard to fix.',
    'Most outages happen right after a change, not from old code breaking on its own.'
  ];
let clickCount = 0;
textBtn.addEventListener('click', () => {
    message.textContent = messages[clickCount % messages.length];
    clickCount++;
  });
  
  // --- Demo 3: bold / larger / color buttons all act on the same #message ---
  const boldBtn = document.getElementById('bold-btn');
  const largerBtn = document.getElementById('larger-btn');
  const colorBtn = document.getElementById('color-btn');
  
  let isBold = false;
  boldBtn.addEventListener('click', () => {  //wait for the click then run this code ---
    isBold = !isBold; 
    message.style.fontWeight = isBold ? 'bold' : 'normal';
  });
  
  let sizeStep = 0;
const fontSizes = [18, 24, 30, 36];
largerBtn.addEventListener('click', () => {
  sizeStep = (sizeStep + 1) % fontSizes.length;
  message.style.fontSize = fontSizes[sizeStep] + 'px';
});
  
  const colors = ['#e0453f', '#3fa9e0', '#4ae08a', '#e0a63f', 'var(--text)'];
  let colorStep = 0;
  colorBtn.addEventListener('click', () => {
    colorStep++;
    message.style.color = colors[colorStep % colors.length];
  });
  //stylr.property dirrectly change one visual property of an element 