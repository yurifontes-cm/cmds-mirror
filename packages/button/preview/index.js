import {Preview} from './Preview';
import * as React from 'react';
import {render} from 'react-dom';
import '../../../fonts/Graphik-Black.ttf';
import '../../../fonts/Graphik-Medium.ttf';
import '../../../fonts/Graphik-Semibold.ttf';
import '../../../fonts/Graphik-Regular.otf';
import '../../../fonts/Graphik-Bold.ttf';

const root = document.createElement('div');
document.body.appendChild(root);

render(<Preview />, root);
