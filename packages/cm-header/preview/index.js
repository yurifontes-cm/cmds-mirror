import { Preview } from './Preview';
import * as React from 'react';
import { render } from 'react-dom';

const root = document.createElement('div');
document.body.appendChild(root);

render(<Preview />, root);
