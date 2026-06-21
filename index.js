'use strict'

const btnOpen = document.getElementById('open');
const btnClose = document.getElementById('close');
const modalWindow = document.getElementById('modal');

btnOpen.addEventListener('click',()=>{
    modalWindow.style.display='flex';
})

btnClose.addEventListener('click',()=>{
    modalWindow.style.display='none';
})

//2

const light = [
    document.getElementById('red'),
    document.getElementById('yellow'),
    document.getElementById('green')
];
const btn = document.getElementById('next');
let i = 0;

btn.addEventListener('click', () => {
    light.forEach(item => item.classList.remove('active'));

    light[i].classList.add('active');

    i = (i + 1) % light.length; 
});

//3
const list = document.getElementById('book');

list.addEventListener('click', (event) => {
    
    if (event.target.tagName === 'LI') {
        console.log(event.target.innerText); 
        
        const allBooks = list.querySelectorAll('li');
        allBooks.forEach(book => book.classList.remove('color'));
        event.target.classList.add('color');
    }
});