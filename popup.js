// Text Reader Popup Script v1.2.0

document.addEventListener('DOMContentLoaded', () => {
  const btnPlay = document.getElementById('btn-play');
  const btnRewind = document.getElementById('btn-rewind');
  const btnForward = document.getElementById('btn-forward');
  const btnShowToolbar = document.getElementById('btn-show-toolbar');
  const playIcon = document.getElementById('play-icon');
  const statusDot = document.getElementById('status-dot');
  const statusText = document.getElementById('status-text');
  const voiceBadge = document.getElementById('voice-badge');
  const speedOpts = document.querySelectorAll('.speed-opt');
  const voiceOpts = document.querySelectorAll('.voice-opt');

  let isPlaying = false;
  let isPaused = false;
  let currentSpeed = 1.0;
  let currentVoice = 'british';

  // ─── Helpers ──────────────────────────────────────────────────────────────
  function sendToContent(action, extra = {}) {
    return new Promise((resolve) => {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (!tabs[0]) return resolve(null);
        chrome.tabs.sendMessage(tabs[0].id, { action, ...extra }, (response) => {
          if (chrome.runtime.lastError) {
            chrome.scripting.executeScript({
              target: { tabId: tabs[0].id },
              files: ['content.js'],
            }, () => {
              chrome.scripting.insertCSS({
                target: { tabId: tabs[0].id },
                files: ['content.css'],
              }, () => {
                setTimeout(() => {
                  chrome.tabs.sendMessage(tabs[0].id, { action, ...extra }, (r) => resolve(r));
                }, 300);
              });
            });
          } else {
            resolve(response);
          }
        });
      });
    });
  }

  function setPlayingState(playing, paused) {
    isPlaying = playing;
    isPaused = paused;

    if (playing) {
      playIcon.innerHTML = '<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>';
      statusDot.className = 'status-dot playing';
      statusText.textContent = 'Reading aloud...';
    } else if (paused) {
      playIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
      statusDot.className = 'status-dot paused';
      statusText.textContent = 'Paused';
    } else {
      playIcon.innerHTML = '<path d="M8 5v14l11-7z"/>';
      statusDot.className = 'status-dot';
      statusText.textContent = 'Ready';
    }
  }

  // ─── Get voice info ───────────────────────────────────────────────────────
  function updateVoiceBadge() {
    const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    let voiceName = 'UK English Female';
    
    if (currentVoice === 'american') {
      voiceName = 'US English Female';
    } else if (currentVoice === 'australian') {
      voiceName = 'AU English Female';
    } else {
      const preferred = [
        'Google UK English Female',
        'Microsoft Libby Online (Natural)',
        'Microsoft Sonia Online (Natural)',
      ];
      for (const name of preferred) {
        if (voices.find(v => v.name.includes(name.split(' ').slice(0, 3).join(' ')))) {
          voiceName = name.split(' ').slice(0, 4).join(' ');
          break;
        }
      }
    }
    voiceBadge.textContent = voiceName;
    voiceBadge.title = voiceName;
  }

  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = updateVoiceBadge;
    updateVoiceBadge();
  }

  // ─── Get current status ───────────────────────────────────────────────────
  async function refreshStatus() {
    const status = await sendToContent('getStatus');
    if (status) {
      setPlayingState(status.isPlaying, status.isPaused);
      currentSpeed = status.speed;
      if (status.voiceName) {
        if (status.voiceName.includes('US') || status.voiceName.includes('United States') || status.voiceName.includes('Samantha') || status.voiceName.includes('Victoria')) {
          currentVoice = 'american';
        } else if (status.voiceName.includes('Australia') || status.voiceName.includes('Natasha')) {
          currentVoice = 'australian';
        } else {
          currentVoice = 'british';
        }
      }
    }
  }
  refreshStatus();

  // ─── Button events ────────────────────────────────────────────────────────
  btnPlay.addEventListener('click', async () => {
    if (isPlaying) {
      await sendToContent('pause');
      setPlayingState(false, true);
    } else if (isPaused) {
      await sendToContent('resume');
      setPlayingState(true, false);
    } else {
      await sendToContent('play');
      setPlayingState(true, false);
    }
  });

  btnRewind.addEventListener('click', async () => {
    await sendToContent('rewind', { seconds: 10 });
    setPlayingState(true, false);
  });

  btnForward.addEventListener('click', async () => {
    await sendToContent('forward', { seconds: 10 });
    setPlayingState(true, false);
  });

  btnShowToolbar.addEventListener('click', async () => {
    await sendToContent('showToolbar');
    window.close();
  });

  // ─── Voice controls ───────────────────────────────────────────────────────
  voiceOpts.forEach(btn => {
    btn.addEventListener('click', async () => {
      voiceOpts.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentVoice = btn.dataset.voice;
      
      let voiceName = 'Google UK English Female';
      if (currentVoice === 'american') {
        voiceName = 'Google US English';
      } else if (currentVoice === 'australian') {
        voiceName = 'Microsoft Natasha Online (Natural) - English (Australia)';
      }
      
      await sendToContent('setVoice', { voiceName });
      updateVoiceBadge();
    });
  });

  // ─── Speed controls ───────────────────────────────────────────────────────
  speedOpts.forEach(btn => {
    btn.addEventListener('click', async () => {
      speedOpts.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentSpeed = parseFloat(btn.dataset.speed);
      await sendToContent('setSpeed', { speed: currentSpeed });
    });
  });
});
