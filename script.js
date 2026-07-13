const sourceLang = document.getElementById('sourceLang');
const targetLang = document.getElementById('targetLang');
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const translateBtn = document.getElementById('translateBtn');
const copyBtn = document.getElementById('copyBtn');
const speakBtn = document.getElementById('speakBtn');

function mockTranslate(text, from, to) {
  if (!text) return '';
  const reversed = text.split('').reverse().join('');
  return `[${from === 'auto' ? 'auto' : from}→${to}] ${reversed}`;
}

function showOutput(value) {
  outputText.textContent = value || 'No translation available yet.';
}

async function translate() {
  const text = inputText.value.trim();
  const from = sourceLang.value;
  const to = targetLang.value;
  if (!text) {
    alert('Please enter text to translate.');
    return;
  }

  translateBtn.textContent = 'Translating...';
  translateBtn.disabled = true;

  try {
    const translated = mockTranslate(text, from, to);
    showOutput(translated);
  } catch (err) {
    showOutput('Translation failed.');
    console.error(err);
  } finally {
    translateBtn.textContent = 'Translate';
    translateBtn.disabled = false;
  }
}

translateBtn.addEventListener('click', translate);
copyBtn.addEventListener('click', async () => {
  const text = outputText.textContent.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1400);
  } catch (err) {
    alert('Copy failed: ' + err.message);
  }
});

speakBtn.addEventListener('click', () => {
  const text = outputText.textContent.trim();
  if (!text) return;
  if (!('speechSynthesis' in window)) {
    alert('Text-to-speech is not supported in this browser.');
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = targetLang.value === 'auto' ? 'en-US' : targetLang.value;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
});

showOutput('Enter text and press Translate to see the result.');
