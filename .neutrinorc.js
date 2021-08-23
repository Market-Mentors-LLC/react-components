const reactComponents = require('@neutrinojs/react-components');
const jest = require('@neutrinojs/jest');

module.exports = {
  options: {
    root: __dirname,
  },
  use: [
    (neutrino) => neutrino.config.module
      /**
       * See: https://github.com/neutrinojs/neutrino/issues/1507#issuecomment-731662783
       */
      .rule('svgr')
      .test(/\.svg$/) // you can pick whatever file extension you like here
      .issuer({ test: /\.[tj]sx?$/ }) // optional, but lets you continue importing SVGs from CSS files etc. without it breaking
      .use('@svgr/webpack')
      .loader(require.resolve('@svgr/webpack'))
      .options({ svgoConfig: { plugins: { removeViewBox: false } } }), // allow resizing SVGs (default options strip viewBox for some strange reason)
    reactComponents({
      devtool: {
        production: 'none',
      },
    }),
    jest(),
  ],
};
