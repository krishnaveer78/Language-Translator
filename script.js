const sourceLang = document.getElementById('sourceLang');
const targetLang = document.getElementById('targetLang');
const inputText = document.getElementById('inputText');
const outputText = document.getElementById('outputText');
const translateBtn = document.getElementById('translateBtn');
const copyBtn = document.getElementById('copyBtn');
const speakBtn = document.getElementById('speakBtn');

const TRANSLATION_API_URL = 'https://libretranslate.de/translate';

async function translateText(text, from, to) {
  const response = await fetch(TRANSLATION_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      q: text,
      source: from === 'auto' ? 'auto' : from,
      target: to,
      format: 'text'
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Translation request failed: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  if (!data.translatedText) {
    throw new Error('No translated text returned by the service.');
  }

  return data.translatedText;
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
    const translated = await translateText(text, from, to);
    showOutput(translated);
  } catch (err) {
    showOutput('Translation failed. Please try again.');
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
