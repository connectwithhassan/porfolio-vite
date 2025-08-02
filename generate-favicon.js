import favicons from 'favicons';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const source = path.join(__dirname, 'src/assets/favicon.jpg');
const destination = path.join(__dirname, 'public');

const configuration = {
  path: '/',
  appName: 'Portfolio',
  appShortName: 'Portfolio',
  appDescription: 'My Personal Portfolio',
  developerName: 'Portfolio Owner',
  developerURL: null,
  dir: 'auto',
  lang: 'en-US',
  background: '#fff',
  theme_color: '#fff',
  appleStatusBarStyle: 'black-translucent',
  display: 'standalone',
  orientation: 'any',
  scope: '/',
  start_url: '/.',
  version: '1.0',
  logging: false,
  pixel_art: false,
  loadManifestWithCredentials: false,
  icons: {
    android: true,
    appleIcon: true,
    appleStartup: false,
    coast: false,
    favicons: true,
    firefox: false,
    windows: false,
    yandex: false
  }
};

async function generateFavicons() {
  try {
    const response = await favicons(source, configuration);

    // Write the HTML tags to a file for reference
    fs.writeFileSync(path.join(__dirname, 'favicon-tags.html'), response.html.join('\n'));

    // Write all the generated files to the public directory
    response.images.forEach(image => {
      fs.writeFileSync(path.join(destination, image.name), image.contents);
    });

    response.files.forEach(file => {
      fs.writeFileSync(path.join(destination, file.name), file.contents);
    });

    console.log('Favicons generated successfully.');
  } catch (error) {
    console.error('Error generating favicons:', error);
  }
}

generateFavicons();
