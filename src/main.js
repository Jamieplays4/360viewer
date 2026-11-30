
import { Viewer } from '@photo-sphere-viewer/core';
import { GyroscopePlugin } from '@photo-sphere-viewer/gyroscope-plugin';

import '@photo-sphere-viewer/core/index.css';
import './style.css';

// Create panorama viewer
const viewer = new Viewer({
  container: document.querySelector('#viewer'),

  panorama: `${import.meta.env.BASE_URL}Bugis Street Taxi Hub Panorama.png`,

  navbar: ['gyroscope'],

  mousemove: true,
  mousewheel: false,

  plugins: [GyroscopePlugin],

  defaultYaw: 0,
  defaultPitch: 0,
  defaultZoomLvl: 0,
});

const gyroscope = viewer.getPlugin(GyroscopePlugin);

// Enter experience button
const enterButton = document.querySelector('#enter-button');
const welcomeScreen = document.querySelector('#welcome-screen');

enterButton.addEventListener('click', async () => {
  enterButton.disabled = true;
  enterButton.textContent = 'LOADING EXPERIENCE...';

  try {
    // Request iPhone motion permission if required
    if (
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function'
    ) {
      const permission =
        await DeviceOrientationEvent.requestPermission();

      if (permission !== 'granted') {
        throw new Error('Motion permission was not granted.');
      }
    }

    // Start gyroscope
    if (await gyroscope.isSupported()) {
      await gyroscope.start();
    }

  } catch (error) {
    console.info(
      'Gyroscope unavailable. Visitors can still explore using touch or mouse.',
      error
    );
  }

  // Enter panorama even if gyroscope is unavailable
  welcomeScreen.classList.add('hidden');
  document.body.classList.add('experience-started');
});
