(() => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const instances = new Map();

  function setStatus(type, message) {
    document.getElementById(`${type}-status`).textContent = message;
  }

  function setupVoiceSearch(type) {
    const form = document.getElementById(`${type}-form`);
    const input = document.getElementById(`${type}-input`);
    const button = form.querySelector(".mic");
    let recognition = null;
    let listening = false;

    function setListening(active) {
      listening = active;
      form.classList.toggle("listening", active);
      button.setAttribute("aria-pressed", String(active));
      button.setAttribute("aria-label", active ? `Stop ${type} voice search` : `Start ${type} voice search`);
    }

    if (SpeechRecognition) {
      recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setListening(true);
        setStatus(type, "Listening… speak now");
      };
      recognition.onresult = event => {
        let finalText = "";
        let interimText = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) finalText += transcript;
          else interimText += transcript;
        }
        input.value = (finalText || interimText).trim();
        if (finalText) setStatus(type, `Recognized: ${finalText.trim()}`);
      };
      recognition.onerror = event => {
        const messages = {
          "not-allowed": "Microphone permission denied. Allow microphone access in your browser.",
          "no-speech": "No speech detected. Tap the microphone and try again.",
          "audio-capture": "No microphone was found on this device.",
          "network": "Speech service network error. Please try again."
        };
        setStatus(type, messages[event.error] || `Voice input error: ${event.error}`);
        setListening(false);
      };
      recognition.onend = () => {
        setListening(false);
        if (!document.getElementById(`${type}-status`).textContent.startsWith("Recognized:")) {
          setStatus(type, input.value ? "Voice input complete." : "Ready for voice search.");
        }
      };
      instances.set(type, recognition);
    } else {
      button.title = "Speech recognition is not supported in this browser";
      setStatus(type, "Voice recognition is not supported here. You can still type in the search field.");
    }

    button.addEventListener("click", () => {
      if (!recognition) {
        setStatus(type, "Try Chrome or Edge over HTTPS or localhost for voice recognition.");
        input.focus();
        return;
      }
      if (listening) {
        recognition.stop();
      } else {
        try {
          setStatus(type, "Requesting microphone access…");
          recognition.start();
        } catch (error) {
          setStatus(type, "Voice search is already starting. Please wait.");
        }
      }
    });

    form.addEventListener("submit", event => {
      event.preventDefault();
      const query = input.value.trim();
      setStatus(type, query ? `Search query: ${query}` : "Type something or use the microphone to search.");
    });
  }

  setupVoiceSearch("basic");
  setupVoiceSearch("premium");
})();
