
import { Viewer } from '@photo-sphere-viewer/core';
import { GyroscopePlugin } from '@photo-sphere-viewer/gyroscope-plugin';

import '@photo-sphere-viewer/core/index.css';
import './style.css';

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

async function enableGyroscope() {
  try {
    if (!(await gyroscope.isSupported())) {
      console.info('Gyroscope is not supported on this device.');
      return;
    }

    await gyroscope.start();

    console.info('Gyroscope enabled!');
  } catch (error) {
    console.info(
      'Gyroscope requires user permission. Tap the gyroscope button to enable it.',
      error,
    );
  }
}

// Attempt automatic activation
enableGyroscope();
