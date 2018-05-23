import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {ToggleActive} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('ToggleActive', module).add('default', () => (
    <ToggleActive>
        {({activeKey, toggleActive}) => {
            return (
                <div>
                    {!activeKey.default && <p>Active!</p>}

                    <button onClick={toggleActive()}
                        style={{background: '#333', color: '#fff', padding: '1rem'}}
                    >
                        Toggle
                    </button>
                </div>
            );
        }}
    </ToggleActive>
));

storiesOf('ToggleActive', module).add('group', () => (
    <ToggleActive>
        {({toggleActive, activeKey}) => {
            return (
                <div>
                    <div>
                        <button
                            onClick={toggleActive('one')}
                            style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                        >
                            Toggle one
                        </button>

                        <button
                            onClick={toggleActive('two')}
                            style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                        >
                            Toggle two
                        </button>

                        <button
                            onClick={toggleActive('three')}
                            style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                        >
                            Toggle three
                        </button>
                    </div>

                    <div>
                        {activeKey.one || activeKey.default ? <div>One</div> : null}
                        {activeKey.two && <div>Two</div>}
                        {activeKey.three && <div>Three</div>}
                    </div>
                </div>
            );
        }}
    </ToggleActive>
));

storiesOf('ToggleActive', module).add('group with always on', () => (
    <ToggleActive>
        {({toggleActive, activeKey}) => {
            return (
                <div>
                    <div>
                        <button
                            onClick={toggleActive('one', true)}
                            style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                        >
                            Toggle one
                        </button>

                        <button
                            onClick={toggleActive('two', true)}
                            style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                        >
                            Toggle two
                        </button>

                        <button
                            onClick={toggleActive('three', true)}
                            style={{background: '#333', padding: '1rem', border: '1px solid #fff', color: '#fff'}}
                        >
                            Toggle three
                        </button>
                    </div>

                    <div>
                        {activeKey.one || activeKey.default ? <div>One</div> : null}
                        {activeKey.two && <div>Two</div>}
                        {activeKey.three && <div>Three</div>}
                    </div>
                </div>
            );
        }}
    </ToggleActive>
));
