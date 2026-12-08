import test from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { createRequire } from 'node:module';
// Next compiles CSS Modules; the Node SSR test only needs the content contract.
const require = createRequire(import.meta.url);
const previousCssLoader = require.extensions['.css'];
require.extensions['.css'] = (module) => { module.exports = {}; };
const { CinematicHero } = require('../src/components/CinematicHero');
if (previousCssLoader) require.extensions['.css'] = previousCssLoader;
else delete require.extensions['.css'];
import type { SiteSettings } from '../src/lib/content';
test('homepage headline and tour finder and private trip link exist before JavaScript runs',()=>{
 const html=renderToStaticMarkup(createElement(CinematicHero,{views:[],destinations:["Akaroa"],settings:{tagline:'Explore New Zealand',description:'A day to remember',heroImage:'/images/brand/Hero-Ocean-Alps.jpg'} as SiteSettings}));
 assert.match(html,/<h1[\s>]/);
 assert.match(html,/action="\/tours"/);
 assert.match(html,/name="destination"/);
 assert.match(html,/>Akaroa<\/option>/);
 assert.match(html,/href="\/private-tours"/);
});
