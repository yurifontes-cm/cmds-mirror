import React from 'react';
import {Menu} from '@cmds/menu';
import {Link, NavLink} from 'react-router-dom';

const staticComponents = [
    {
        folderName: 'list',
        name: 'List',
        displayName: 'List',
    },
];

const sortComponents = componentList => componentList.concat().sort((a, b) => (a.name < b.name ? -1 : 1));

const Sidebar = ({docs}) => {
    const components = [...docs, ...staticComponents];
    const sortedComponents = sortComponents(components);

    return (
        <div className="c-sidebar">
            <Menu>
                <div>
                    <h4 className="cmds-heading-sub-title">
                        <NavLink className="normal"
                            exact={true}
                            to="/">
                            CMDS
                        </NavLink>
                    </h4>
                </div>
                <div>
                    <h4 className="cmds-heading-sub-title">Design</h4>
                    <ul>
                        <li>
                            <NavLink activeClassName="is-active"
                                className="normal"
                                exact={true}
                                to="/color">
                                Color
                            </NavLink>
                        </li>
                        <li>
                            <NavLink activeClassName="is-active"
                                className="normal"
                                exact={true}
                                to="/grid">
                                Grid
                            </NavLink>
                        </li>
                        <li>
                            <Link to="/motion">Motion</Link>
                        </li>
                        <li>
                            <Link to="/spacing">Spacing</Link>
                        </li>
                        <li>
                            <Link to="/typography">Typography</Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="cmds-heading-sub-title">Copy</h4>
                    <ul>
                        <li>
                            <Link to="/voice">Voice and Tone</Link>
                        </li>
                        <li>
                            <Link to="/writing">Writing for Users</Link>
                        </li>
                        <li>
                            <Link to="/capitalization">Capitalization</Link>
                        </li>
                        <li>
                            <Link to="/punctuation">Punctuation</Link>
                        </li>
                        <li>
                            <Link to="/words">Word List</Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h4 className="cmds-heading-sub-title">Components</h4>
                    <ul>
                        {sortedComponents.map((x, index) => {
                            return (
                                <li key={`nav-menu-${index}`}>
                                    <Link to={`/${x.folderName}`}>{x.name}</Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
                <div>
                    <h4 className="cmds-heading-sub-title">Utilities</h4>
                    <ul>
                        <li>
                            <Link to="/key-controls">Key Controls</Link>
                        </li>
                        <li>
                            <Link to="/visibility">Visibility</Link>
                        </li>
                    </ul>
                </div>
            </Menu>
        </div>
    );
};

export {Sidebar};
