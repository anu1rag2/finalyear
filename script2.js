
  // Helper function for formatting seconds two digit
  function formatTime(seconds) {
    return seconds < 10 ? '0' + seconds : seconds;
  }

  // Traffic Signal class to handle each signal state and timer logic
  class TrafficSignal {
    constructor(config, container) {
      this.name = config.name;
      this.location = config.location; // string describing location/nearest street or distance
      this.timings = config.timings; // object with red, green, yellow seconds
      this.cycleOrder = ['red', 'green', 'yellow'];
      this.currentIndex = config.initialIndex || 0;
      this.timerValue = this.timings[this.cycleOrder[this.currentIndex]];
      this.cycleCount = 0;
      this.elapsedSeconds = 0;

      // Create DOM elements
      this.card = document.createElement('section');
      this.card.className = 'traffic-signal-card';
      this.card.setAttribute('aria-label', `Traffic signal ${this.name} at ${this.location}`);
      this.card.setAttribute('role', 'region');

      this.title = document.createElement('h2');
      this.title.className = 'signal-name';
      this.title.textContent = this.name;

      this.locationInfo = document.createElement('p');
      this.locationInfo.style.fontSize = '0.9rem';
      this.locationInfo.style.color = '#dcdcdc';
      this.locationInfo.style.marginBottom = '12px';
      this.locationInfo.textContent = `Location: ${this.location}`;

      // Traffic light container
      this.trafficLight = document.createElement('div');
      this.trafficLight.className = 'traffic-light';
      this.trafficLight.setAttribute('aria-hidden', 'true');

      // Lights
      this.redLight = document.createElement('div');
      this.redLight.className = 'light red';
      this.yellowLight = document.createElement('div');
      this.yellowLight.className = 'light yellow';
      this.greenLight = document.createElement('div');
      this.greenLight.className = 'light green';

      this.trafficLight.appendChild(this.redLight);
      this.trafficLight.appendChild(this.yellowLight);
      this.trafficLight.appendChild(this.greenLight);

      // Status and timer text
      this.statusText = document.createElement('div');
      this.statusText.className = 'status-text';
      this.statusText.setAttribute('aria-live', 'polite');
      this.statusText.setAttribute('aria-atomic', 'true');

      this.timerText = document.createElement('div');
      this.timerText.className = 'timer-text';
      this.timerText.setAttribute('aria-live', 'polite');
      this.timerText.setAttribute('aria-atomic', 'true');

      // Details container
      this.detailsList = document.createElement('div');
      this.detailsList.className = 'details-list';
      this.detailsList.setAttribute('aria-live', 'polite');
      this.detailsList.setAttribute('aria-atomic', 'true');

      this.nextSignalSpan = document.createElement('span');
      this.cycleCountSpan = document.createElement('span');
      this.elapsedTimeSpan = document.createElement('span');

      this.detailsList.appendChild(this.nextSignalSpan);
      this.detailsList.appendChild(this.cycleCountSpan);
      this.detailsList.appendChild(this.elapsedTimeSpan);

      // Assemble card
      this.card.appendChild(this.title);
      this.card.appendChild(this.locationInfo);
      this.card.appendChild(this.trafficLight);
      this.card.appendChild(this.statusText);
      this.card.appendChild(this.timerText);
      this.card.appendChild(this.detailsList);

      container.appendChild(this.card);

      this.updateDisplay();
    }

    updateLights(signal) {
      this.redLight.classList.remove('active');
      this.yellowLight.classList.remove('active');
      this.greenLight.classList.remove('active');
      if (signal === 'red') this.redLight.classList.add('active');
      else if (signal === 'yellow') this.yellowLight.classList.add('active');
      else if (signal === 'green') this.greenLight.classList.add('active');
    }

    updateDisplay() {
      const currentSignal = this.cycleOrder[this.currentIndex];
      const nextSignal = this.cycleOrder[(this.currentIndex + 1) % this.cycleOrder.length];
      this.updateLights(currentSignal);
      this.statusText.textContent = `Current Signal: ${currentSignal.toUpperCase()}`;
      this.nextSignalSpan.textContent = `Next Signal: ${nextSignal.toUpperCase()}`;
      this.cycleCountSpan.textContent = `Cycle Count: ${this.cycleCount}`;
      this.elapsedTimeSpan.textContent = `Elapsed Time: ${this.elapsedSeconds}s`;
      this.timerText.textContent = formatTime(this.timerValue);
    }

    tick() {
      if (this.timerValue <= 0) {
        this.currentIndex = (this.currentIndex + 1) % this.cycleOrder.length;
        this.timerValue = this.timings[this.cycleOrder[this.currentIndex]];
        if (this.currentIndex === 0) this.cycleCount++;
      } else {
        this.timerValue--;
      }
      this.elapsedSeconds++;
      this.updateDisplay();
    }
  }

  // Container for signals
  const container = document.getElementById('signalsContainer');

  // Simulated data for nearby traffic signals
  const simulatedSignals = [
    {
      name: 'Signal A',
      location: 'Main St & 1st Ave (200m)',
      timings: { red: 12, green: 8, yellow: 4 },
      initialIndex: 0 // start at red
    },
    {
      name: 'Signal B',
      location: '2nd St & Park Blvd (350m)',
      timings: { red: 10, green: 10, yellow: 3 },
      initialIndex: 1 // start at green
    },
    {
      name: 'Signal C',
      location: '3rd St & Pine Rd (480m)',
      timings: { red: 10, green: 10, yellow: 5 },
      initialIndex: 2 // start at yellow
    }
  ];

  const signalInstances = simulatedSignals.map(sigConfig => new TrafficSignal(sigConfig, container));

  // Tick interval for all signals (every second)
  setInterval(() => {
    signalInstances.forEach(signal => signal.tick());
  }, 1000);
