import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {ToggleActive} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('ToggleActive', module).add('default', () => (
    <ToggleActive>
        {({isActive, toggleActive}) => {
            return (
                <div>
                    {isActive && <p>Active!</p>}

                    <button onClick={toggleActive}
                        style={{background: '#333', color: '#fff'}}
                    >
                        Toggle
                    </button>
                </div>
            );
        }}
    </ToggleActive>
));
