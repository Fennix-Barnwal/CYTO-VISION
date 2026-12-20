import React from 'react';import {createRoot} from 'react-dom/client'
import './fonts.css';import './styles.css';import App from './App.jsx'
import syneUrl from '../node_modules/@fontsource-variable/syne/files/syne-latin-wght-normal.woff2?url'
import manropeUrl from '../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url'
/* preload the two fonts used above the fold so the intro never flashes a fallback face */
;[syneUrl,manropeUrl].forEach(h=>{const l=document.createElement('link');l.rel='preload';l.as='font';l.type='font/woff2';l.crossOrigin='anonymous';l.href=h;document.head.appendChild(l)})
createRoot(document.getElementById('root')).render(<App/>)
