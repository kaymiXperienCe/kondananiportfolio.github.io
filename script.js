'use strict';
const btnContact = document.querySelector('.btn-contact');
const myhide = document.querySelector('.hidden');
// const form = document.getElementById('contactForm');
// const message = document.getElementById('formMessage');

btnContact.addEventListener('click', () => {
  myhide.classList.remove('hidden');
});
// form.addEventListener('submit', e => {
//   e.preventDefault();
//   const name = document.getElementById('name').value.trim();
//   const email = document.getElementById('email').value.trim();
//   const text = document.getElementById('message').value.trim();

//   if (!name || !email || !text) {
//     message.textContent = 'Please fill in all fields.';
//     message.style.color = 'red';
//     return;
//   }

//   if (!email.includes('@')) {
//     message.textContent = 'Please enter a valid email.';
//     message.style.color = 'red';
//     return;
//   }

//   message.textContent = 'Message sent successfully!';
//   message.style.color = 'green';
//   form.reset();
// });
