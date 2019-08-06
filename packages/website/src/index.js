
import * as React from 'react';
import {render} from 'react-dom';
import App from './App';
import '@cm-utils/polyfills';

const root = document.createElement('div');

document.body.appendChild(root);

render(<App />, root);
