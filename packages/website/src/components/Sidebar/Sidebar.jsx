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
                            <Link to="/voice-tone">Voice and tone</Link>
                        </li>
                        <li>
                            <Link to="/acronyms">Acronyms and initialisms</Link>
                        </li>
                        <li>
                            <Link to="/addressing-users">Addressing users</Link>
                        </li>
                        <li>
                            <Link to="/brands-companies-products">Brands, companies, and products</Link>
                        </li>
                        <li>
                            <Link to="/capitalization">Capitalization</Link>
                        </li>
                        <li>
                            <Link to="/dates-times">Dates and times</Link>
                        </li>
                        <li>
                            <Link to="/errors">Errors</Link>
                        </li>
                        <li>
                            <Link to="/file-extensions">File extensions</Link>
                        </li>
                        <li>
                            <Link to="/lists">Lists</Link>
                        </li>
                        <li>
                            <Link to="/log-in-log-out">Log in, log out, sign up</Link>
                        </li>
                        <li>
                            <Link to="/numbers">Numbers</Link>
                        </li>
                        <li>
                            <Link to="/punctuation">Punctuation</Link>
                        </li>
                        <li>
                            <Link to="/ui-elements">UI elements</Link>
                        </li>
                        <li>
                            <Link to="/validation">Validation</Link>
                        </li>
                        <li>
                            <Link to="/words">Word list</Link>
                        </li>
                        <li>
                            <Link to="/words-phrases">Words and phrases to avoid</Link>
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
                    <h4 className="cmds-heading-sub-title">CSS Utilities</h4>
                    <ul>
                        <li>
                            <Link to="/visibility">Visibility</Link>
                        </li>

                        <li>
                            <Link to="/break-word">Break word</Link>
                        </li>
                    </ul>
                </div>
            </Menu>
        </div>
    );
};

export {Sidebar};
