'use strict';
// Selecting elements
const score0E1 = document.getElementById('score--0');
const score1E1 = document.getElementById('score--1');
const current0E1 = document.getElementById('current--0');
const current1E1 = document.getElementById('current--1');
const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');
const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

// Initial Statements
// score0E1.textContent = 0;
// score1E1.textContent = 0;
// diceEl.classList.add('hidden');
let score, current, activePlayer, playing;
const init = function () {
  score = [0, 0];
  current = 0;
  activePlayer = 0;
  playing = true;
  score0E1.textContent = 0;
  score1E1.textContent = 0;
  current0E1.textContent = 0;
  current1E1.textContent = 0;
  player0.classList.remove('player--winner');
  player1.classList.remove('player--winner');
  diceEl.classList.add('hidden');
  // player0.classList.remove('player--active');
  player0.classList.add('player--active');
  player1.classList.remove('player--active');
};
// let score = [0, 0];
// let current = 0;
// let activePlayer = 0;
// let playing = true;
const switchPlayer = () => {
  current = 0;
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0.classList.toggle('player--active');
  player1.classList.toggle('player--active');
};
init();
// Dice roll functionality
btnRoll.addEventListener('click', () => {
  if (playing) {
    // Generate random dice roll
    const dice = Math.trunc(Math.random() * 6) + 1;
    console.table(dice);

    // Display dice roll
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;
    //   dice.src = 'dice-' + dice + '.png';

    // If rolled 1
    if (dice !== 1) {
      // Add dice to current score
      current += dice;
      document.getElementById(`current--${activePlayer}`).textContent = current;
    } else {
      // Switch to next player
      switchPlayer();
      // if (activePlayer === 0) {
      //   activePlayer = 1;
      // } else {
      //   activePlayer = 0;
      // }
    }
  }
});

// Holds score functionality
btnHold.addEventListener('click', function () {
  if (playing) {
    console.table(score);
    // Add current score to total score
    score[activePlayer] += current;
    document.getElementById(`score--${activePlayer}`).textContent =
      score[activePlayer];
    console.table(score);
    // If score is greater or equal to 100
    if (score[activePlayer] >= 100) {
      playing = false;
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
      diceEl.classList.add('hidden');
    } else {
      // Switch to next player
      switchPlayer();
    }
  }
});

//  Unrefactored Version
// btnNew.addEventListener('click', function () {
//   score0E1.textContent = 0;
//   score1E1.textContent = 0;
//   current = 0;
//   score = [0, 0];
//   current0E1.textContent = 0;
//   current1E1.textContent = 0;
//   diceEl.classList.add('hidden');
//   player0.classList.remove('player--active');
//   player1.classList.remove('player--active');
//   activePlayer = 0;
//   player0.classList.add('player--active');
//   player0.classList.remove('player--winner');
//   player1.classList.remove('player--winner');
// });
btnNew.addEventListener('click', init);
