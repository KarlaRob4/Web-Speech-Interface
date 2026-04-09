/*
 * Check for browser support
 */
var supportMsg = document.getElementById('msg');

if ('speechSynthesis' in window && 'webkitSpeechRecognition' in window) {
    supportMsg.innerHTML = 'Your browser <strong>supports</strong> speech synthesis and speech recognition.';
} else {
    supportMsg.innerHTML = 'Sorry, your browser <strong>does not support</strong> speech synthesis or speech recognition.<br>Try this in <a href="https://www.google.co.uk/intl/en/chrome/browser/canary.html">Chrome Canary</a>.';
    supportMsg.classList.add('not-supported');
}


// Get the 'speak' button
var button = document.getElementById('speak');
// Get the text input element.
var speechMsgInput = document.getElementById('speech-msg');
// Add event listener to the 'speak' button
button.addEventListener('click', function() {
  // Get the input text value
  var textToSpeak = speechMsgInput.value;

  if (textToSpeak.trim() !== '') {
    speak(textToSpeak);
  } else {
    alert('Please enter some text to speak.');
  }
});


// Get the voice select element.
var voiceSelect = document.getElementById('voice');

// Get the attribute controls.
var volumeInput = document.getElementById('volume');
var rateInput = document.getElementById('rate');
var pitchInput = document.getElementById('pitch');

// Execute loadVoices.
loadVoices();


window.speechSynthesis.onvoiceschanged = function(e) {
    loadVoices();
};
// Fetch the list of voices and populate the voice options.
function loadVoices() {
  // Fetch the available voices.
	var voices = speechSynthesis.getVoices();
  
  // Loop through each of the voices.
	voices.forEach(function(voice, i) {
    // Create a new option element.
		var option = document.createElement('option');
    
    // Set the options value and text.
		option.value = voice.name;
		option.innerHTML = voice.name;
		  
    // Add the option to the voice selector.
		voiceSelect.appendChild(option);
	});
}
  
  function populateVoiceList(voices) {
    var voiceSelect = document.getElementById('voice');
    voiceSelect.innerHTML = ''; // Limpia el selector antes de llenarlo
    voices.forEach(function(voice, i) {
      var option = document.createElement('option');
      option.value = voice.name;
      option.innerHTML = `${voice.name} (${voice.lang})`;
      voiceSelect.appendChild(option);
    });
  }
  


function listen() {
    let inputArea = document.getElementById('input-area');
    let outputArea = document.getElementById('output-area');
  
    var recognition = new webkitSpeechRecognition();
    recognition.lang = "en-GB";
    recognition.start();
  
    recognition.onresult = function(event) {
      let transcript = event.results[0][0].transcript.toLowerCase();
      outputArea.innerHTML = `You said: "${transcript}"`;
  
      if (transcript.includes("hello")) {
        outputArea.innerHTML = "Hello, User!";
        speak("Hello, User!");
      } else if (transcript.includes("weather")) {
        window.open("https://www.google.com/search?q=weather");
      } else if (transcript.includes("teacher")) {
        outputArea.innerHTML = "What do you want Chief...";
        speak("What do you want Chief...");
      } else if (transcript.includes("qué hora es") || transcript.includes("what time is it")) {
        let now = new Date();
        let currentHour = now.getHours();
        let currentMinute = now.getMinutes();
        let timeString = `It is ${currentHour}:${currentMinute < 10 ? '0' : ''}${currentMinute}`;
        
        outputArea.innerHTML = timeString;
        speak(timeString);
      } else {
        outputArea.innerHTML = "I don't know what you mean.";
        speak("I don't know what you mean.");
      }
    }
  }
  
 // Create a new utterance for the specified text and add it to
// the queue.
function speak(text) {
  // Create a new instance of SpeechSynthesisUtterance.
	var msg = new SpeechSynthesisUtterance();
  
  // Set the text.
	msg.text = text;
  
  // Set the attributes.
	msg.volume = parseFloat(volumeInput.value);
	msg.rate = parseFloat(rateInput.value);
	msg.pitch = parseFloat(pitchInput.value);
  
  // If a voice has been selected, find the voice and set the
  // utterance instance's voice attribute.
	if (voiceSelect.value) {
		msg.voice = speechSynthesis.getVoices().filter(function(voice) { return voice.name == voiceSelect.value; })[0];
	}
  
  // Queue this utterance.
	window.speechSynthesis.speak(msg);
}
  