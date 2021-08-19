const { toPascalCase } = require('./utils');
const { writeFileSync } = require('fs');
const path = require('path');

const generateIconComponentFile = (icons, { dir }) => {
  const indexContent = [
    "import React from 'react';",
    "import Icon from './Icon';",
    '',
    icons
      .map(
        icon =>
          `export const ${toPascalCase(
            icon,
          )} = props => <Icon {...props} name="${icon}" />;`,
      )
      .join('\n'),
  ].join('\n');

  let filename = path.join( dir, 'index.js' );
  writeFileSync( filename, indexContent);
  console.log('Icon component file created! ✅');
};

const generateWebIconMap = (icons, { dir }) => {
  const iconMapContent = [
    icons
      .map(
        icon =>
          `import { ReactComponent as ${toPascalCase(
            icon,
          )} } from './${icon}.svg';`,
      )
      .join('\n'),
    '',
    'export default {',
    icons.map(icon => `"${icon}": ${toPascalCase(icon)}, `).join('\n'),
    '};',
  ].join('\n');

  let filename = path.join( dir, 'icon-map.js' );
  writeFileSync( filename, iconMapContent);
  console.log('Web Icon Map created! ✅');
};

module.exports = {
  generateIconComponentFile,
  generateWebIconMap
};
