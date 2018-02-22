import React from 'react';
import {Menu} from '../src/Menu';

const MenuCode = () => (
    <Menu>
        <div>
            <h2 className="cmds-heading-sub-title">Heading</h2>
            <ul>
                <li>
                    <a href="#">Navigation item 1</a>
                </li>
                <li>
                    <a href="#">Navigation item 2</a>
                </li>
            </ul>
        </div>
    </Menu>
);

export {MenuCode};
