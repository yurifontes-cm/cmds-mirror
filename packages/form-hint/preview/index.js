import React from 'react';
import ReactDOM from 'react-dom';
import {AppContainer} from 'react-hot-loader';
import {Preview} from './Preview';

const render = Component => {
    ReactDOM.render(
        <AppContainer>
            <Component />
        </AppContainer>,
        document.getElementById('root')
    );
};

render(Preview);

if (module.hot) {
    module.hot.accept('./Preview', () => {
        render(Preview);
    });
}
