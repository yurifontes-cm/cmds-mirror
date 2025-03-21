import React from 'react';
import {createRoot} from 'react-dom/client';

declare global {
    interface Window { process: any; }
}

// needs to be mocked in Vite, Webpack shims this.
window.process = {cwd: () => ''};

import App from './App';

const container = document.getElementById('root');
const root = createRoot(container!);

root.render(<App />);
