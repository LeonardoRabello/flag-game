import { flags } from './constants.js';

function getRandomFlag() {
    const flagUrls = Object.values(flags);
    const flagNames= Object.keys(flags);
    const randomIndex = Math.floor(Math.random() * flagUrls.length);
    console.log(randomIndex)
  
    document.getElementById('flag-img').src = flagUrls[randomIndex];
    document.getElementById('answer').textContent = flagNames[randomIndex];
}

document.addEventListener('DOMContentLoaded', getRandomFlag);