const openButton = document.getElementById('trigger-modal');
const closeButton = document.getElementById('close-modal');

if (!openButton) {
  throw new Error('Missing required element: #trigger-modal');
}
if (!closeButton) {
  throw new Error('Missing required element: #close-modal');
}

function toggleModal() {
  const modalDiv = document.querySelector('.popup-modal');
  const backdrop = document.querySelector('.backdrop');
  if (!modalDiv) {
    throw new Error('Missing required element: .popup-modal');
  }
  if (!backdrop) {
    throw new Error('Missing required element: .backdrop');
  }
  modalDiv.classList.toggle('show');
  backdrop.classList.toggle('show');
}

openButton.addEventListener('click', toggleModal);
closeButton.addEventListener('click', toggleModal);
