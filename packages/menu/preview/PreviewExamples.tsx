import React, {Component} from 'react';
import {Menu} from '../src';


const examples = [
    {
        name: 'Default',
        component: () => (
            <div style={{padding: '2rem'}}>
                <Menu>
                    <div>
                        <h2 className="cmds-heading-sub-title">First part</h2>
                        <ul>
                            <li>
                                <a href="#">Navigation item 1</a>
                            </li>
                            <li>
                                <a href="#">Navigation item 2</a>
                            </li>
                            <li>
                                <a href="#">Navigation item 3</a>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="cmds-heading-sub-title">Second part</h2>
                        <ul>
                            <li>
                                <a href="#">Navigation item 1</a>
                            </li>
                            <li>
                                <a href="#">Navigation item 2</a>
                            </li>
                            <li>
                                <a href="#">Navigation item 3</a>
                            </li>
                            <li>
                                <a href="#">Navigation item 4</a>
                            </li>
                        </ul>
                    </div>
                </Menu>
            </div>
        )
    }
];

export {examples};
