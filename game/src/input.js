// Input, translated into small action objects the shell understands: a letter (typed on the
// keyboard or clicked on the on-screen alphabet), a nudge of the letter cursor (arrow keys),
// a confirm (Enter, or any click while a menu screen is up), or a click at a point — the
// renderer hit-tests points, because it owns the layout the player sees.

export const ACTION_LETTER = 'letter';
export const ACTION_MOVE = 'move';
export const ACTION_CONFIRM = 'confirm';
export const ACTION_CLICK = 'click';

export function createInput(canvas, dispatch) {
  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (/^[a-zA-Z]$/.test(event.key)) dispatch({ type: ACTION_LETTER, letter: event.key.toLowerCase() });
    else if (event.key === 'ArrowLeft') dispatch({ type: ACTION_MOVE, dir: -1 });
    else if (event.key === 'ArrowRight') dispatch({ type: ACTION_MOVE, dir: 1 });
    else if (event.key === 'Enter') dispatch({ type: ACTION_CONFIRM });
    else return;
    event.preventDefault();
  });
  canvas.addEventListener('pointerdown', (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) * (canvas.width / rect.width);
    const y = (event.clientY - rect.top) * (canvas.height / rect.height);
    dispatch({ type: ACTION_CLICK, x, y });
  });
}
