function openLetter() {
  const nameInput = document.getElementById('nameInput');
  const preview = document.getElementById('senderPreview');
  const name = nameInput ? nameInput.value.trim() : '';
  const fallback = preview ? preview.textContent.trim() : '';
  const senderName = name || fallback || 'My Love';
  window.location.href = `letter.html?name=${encodeURIComponent(senderName)}`;
}

function updateSenderPreview() {
  const nameInput = document.getElementById('nameInput');
  const name = nameInput ? nameInput.value.trim() : '';
  const senderPreview = document.getElementById('senderPreview');
  if (senderPreview) {
    senderPreview.textContent = name || 'My Love';
  }
}

function getQueryParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key) || '';
}

function renderLetterPage() {
  const senderName = getQueryParam('name') || 'My Love';
  const senderElements = document.querySelectorAll('.sender-name');
  senderElements.forEach((element) => {
    element.textContent = senderName;
  });

  const proposalLink = document.getElementById('proposalLink');
  if (proposalLink) {
    proposalLink.href = `girlfriend.html?name=${encodeURIComponent(senderName)}`;
  }
}

function renderProposalPage() {
  const senderName = getQueryParam('name') || 'My Love';
  const senderElements = document.querySelectorAll('.sender-name');
  senderElements.forEach((element) => {
    element.textContent = senderName;
  });
}

let yesScale = 1;
let noChoiceCount = 0;
const noChoiceMessages = [
  'Are you sure?',
  'Are you confident?',
  'Do not lie to me now',
  'Please reconsider',
  'PLEASSEEE',
  'I will hack you',
  'This is your last chance',
  'RECONSIDER',
  'Okay whatever',
  'I AM KIDDING'
];

function handleGirlfriendChoice(choice) {
  const proposalText = document.getElementById('proposalText');
  const proposalNote = document.getElementById('proposalNote');
  const yesButton = document.getElementById('yesButton');

  if (choice === 'no') {
    const nextIndex = Math.min(noChoiceCount, noChoiceMessages.length - 1);
    if (proposalText) {
      proposalText.textContent = noChoiceMessages[nextIndex];
    }


    if (yesButton) {
      yesScale += 0.18;
      yesButton.style.transform = `scale(${yesScale})`;
      yesButton.style.transition = 'transform 0.2s ease';
    }

    noChoiceCount += 1;
    return;
  }

  const senderName = getQueryParam('name') || 'My Love';
  window.location.href = `yay.html?name=${encodeURIComponent(senderName)}`;
}

window.addEventListener('DOMContentLoaded', () => {
  if (document.body.classList.contains('letter-open-page')) {
    renderLetterPage();
  }
  if (document.body.classList.contains('proposal-page')) {
    renderProposalPage();
  }
});
