const { readdirSync } = require('fs');
const { isSVG, removeExtension } = require('./utils');
const {
  generateWebIconMap,
  generateIconComponentFile,
} = require('./generators');
const path = require('path');

const ICON_SOURCE_FOLDER = path.join( __dirname, '../src/components/Icon/assets/icons/' );
const ICON_OUTPUT_FOLDER = path.join( __dirname, '../src/components/Icon/' );

const icons = readdirSync(ICON_SOURCE_FOLDER)
  .filter(isSVG)
  .map(removeExtension);

try {
  generateIconComponentFile(icons, { dir: ICON_OUTPUT_FOLDER });
  generateWebIconMap(icons, { dir: ICON_SOURCE_FOLDER });
} catch (e) {
  console.error(e);
}
