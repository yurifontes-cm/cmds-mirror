import React from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {Menu} from '../src/index.js';
import 'cm-polyfill';
import '../../../storybook/common.scss';

storiesOf('Menu', module).add('default', () => (
  <div style={{padding: '2rem'}}>
    <Menu>
        <div>
            <div>
                <h2 className="cmds-heading-sub-title">First part</h2>
            </div>
            <ul>
                <li className="cmds-menu__item">
                    <a aria-current="false"
                        className="cmds-menu__link"
                        href="#"
                    >
                        Navigation item 1
                    </a>
                </li>
                <li className="cmds-menu__item">
                    <a aria-current="false"
                        className="cmds-menu__link"
                        href="#"
                    >
                        Navigation item 2
                    </a>
                </li>
                <li className="cmds-menu__item">
                    <a aria-current="false"
                        className="cmds-menu__link"
                        href="#"
                    >
                        Navigation item 3
                    </a>
                </li>
            </ul>
        </div>

        <div>
            <div>
                <h2 className="cmds-heading-sub-title">Second part</h2>
            </div>
            <ul>
                <li className="cmds-menun__item">
                    <a aria-current="false"
                        className="cmds-menu__link"
                        href="#"
                    >
                        Navigation item 1
                    </a>
                </li>
                <li className="cmds-menu__item">
                    <a aria-current="false"
                        className="cmds-menu__link"
                        href="#"
                    >
                        Navigation item 2
                    </a>
                </li>
                <li className="cmds-menu__item">
                    <a aria-current="false"
                        className="cmds-menu__link"
                        href="#"
                    >
                        Navigation item 3
                    </a>
                </li>
                <li className="c-menu__item">
                    <a aria-current="false"
                        className="cmds-menu__link"
                        href="#"
                    >
                        Navigation item 4
                    </a>
                </li>
            </ul>
        </div>
    </Menu>
  </div>
));
