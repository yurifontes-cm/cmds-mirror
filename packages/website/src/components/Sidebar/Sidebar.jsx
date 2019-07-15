import React from 'react';
import {Menu} from '@cmds/menu';
import {NavLink} from 'react-router-dom';
import {ReactToggleActive} from '@cm-utils/react-toggle-active';
import {SiteSearch} from '~components/SiteSearch';

const sortComponents = componentList => componentList.concat().sort((a, b) => (a.name < b.name ? -1 : 1));

const Sidebar = ({docs}) => {
    const components = [...docs];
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

                <SiteSearch docs={docs} />

                <div className="c-sidebar__menus cmds-spacing--auto-large">
                    <ReactToggleActive>
                        {({activeKey, toggleActive}) => {
                            return (
                                <div>
                                    <h4 className="cmds-heading-sub-title">
                                        <button
                                            aria-controls="foundationKey"
                                            aria-expanded={activeKey.foundationKey}
                                            onClick={toggleActive('foundationKey')}
                                            style={{color: 'currentColor'}}
                                        >
                                            Foundation
                                        </button>
                                    </h4>
                                    {activeKey.foundationKey && (
                                        <ul id="foundationKey">
                                            <li>
                                                <ReactToggleActive>
                                                    {({activeKey, toggleActive}) => {
                                                        return (
                                                            <div>
                                                                <h4 className="cmds-heading-sub-title">
                                                                    <button
                                                                        aria-controls="typographyKey"
                                                                        aria-expanded={activeKey.typographyKey}
                                                                        onClick={toggleActive('typographyKey')}
                                                                        style={{color: 'currentColor'}}>
                                                                        Typography
                                                                    </button>
                                                                </h4>
                                                                {activeKey.typographyKey && (
                                                                    <ul id="typographyKey">
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                className="normal"
                                                                                exact={true}
                                                                                to="/typography">
                                                                                Font size and font weight
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                className="normal"
                                                                                exact={true}
                                                                                to="/headings">
                                                                                Headings
                                                                            </NavLink>
                                                                        </li>
                                                                    </ul>
                                                                )}
                                                            </div>
                                                        );
                                                    }}
                                                </ReactToggleActive>
                                            </li>
                                            <li>
                                                <ReactToggleActive>
                                                    {({activeKey, toggleActive}) => {
                                                        return (
                                                            <div>
                                                                <h4 className="cmds-heading-sub-title">
                                                                    <button
                                                                        aria-controls="copyKey"
                                                                        aria-expanded={activeKey.copyKey}
                                                                        onClick={toggleActive('copyKey')}
                                                                        style={{color: 'currentColor'}}>
                                                                        Copy
                                                                    </button>
                                                                </h4>
                                                                {activeKey.copyKey && (
                                                                    <ul id="copyKey">
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/voice-tone">
                                                                                Voice and tone
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/acronyms">
                                                                                Acronyms and initialisms
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/addressing-users">
                                                                                Addressing users
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/brands-companies-products">
                                                                                Brands, companies, and products
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/capitalization">
                                                                                Capitalization
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink
                                                                                activeClassName="is-active"
                                                                                to="/currency"
                                                                            >Currency
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/dates-times">
                                                                                Dates and times
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/errors">
                                                                                Errors
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/file-extensions">
                                                                                File extensions
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/lists">
                                                                                Lists
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/log-in-log-out">
                                                                                Log in, log out, sign up
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/numbers">
                                                                                Numbers
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/punctuation">
                                                                                Punctuation
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/ui-elements">
                                                                                UI elements
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/validation">
                                                                                Validation
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/words">
                                                                                Word list
                                                                            </NavLink>
                                                                        </li>
                                                                        <li>
                                                                            <NavLink activeClassName="is-active"
                                                                                to="/words-phrases">
                                                                                Words and phrases to avoid
                                                                            </NavLink>
                                                                        </li>
                                                                    </ul>
                                                                )}
                                                            </div>
                                                        );
                                                    }}
                                                </ReactToggleActive>
                                            </li>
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
                                                <NavLink activeClassName="is-active"
                                                    to="/spacing">
                                                    Spacing
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink activeClassName="is-active"
                                                    to="/motion">
                                                    Motion
                                                </NavLink>
                                            </li>
                                        </ul>
                                    )}
                                </div>
                            );
                        }}
                    </ReactToggleActive>
                    <ReactToggleActive>
                        {({activeKey, toggleActive}) => {
                            return (
                                <div>
                                    <h4 className="cmds-heading-sub-title">
                                        <button
                                            aria-controls="componentKey"
                                            aria-expanded={activeKey.componentKey}
                                            onClick={toggleActive('componentKey')}
                                            style={{color: 'currentColor'}}
                                        >
                                            Components
                                        </button>
                                    </h4>
                                    {activeKey.componentKey && (
                                        <ul id="componentKey">
                                            <li>
                                                <ReactToggleActive>
                                                    {({activeKey, toggleActive}) => {
                                                        return (
                                                            <div>
                                                                <h4 className="cmds-heading-sub-title">
                                                                    <button
                                                                        aria-controls="dataVizKey"
                                                                        aria-expanded={activeKey.dataVizKey}
                                                                        onClick={toggleActive('dataVizKey')}
                                                                        style={{color: 'currentColor'}}
                                                                    >
                                                                        Data visualization
                                                                    </button>
                                                                </h4>
                                                                {activeKey.dataVizKey && (
                                                                    <ul id="dataVizKey">
                                                                        {sortedComponents.map((x, index) => {
                                                                            if (x.category === 'data-visualization') {
                                                                                return (
                                                                                    <li key={`nav-menu-${index}`}>
                                                                                        <NavLink activeClassName="is-active"
                                                                                            to={`/${x.folderName}`}>
                                                                                            {x.name}
                                                                                        </NavLink>
                                                                                    </li>
                                                                                );
                                                                            }
                                                                        })}
                                                                    </ul>
                                                                )}
                                                            </div>
                                                        );
                                                    }}
                                                </ReactToggleActive>
                                            </li>
                                            <li>
                                                <ReactToggleActive>
                                                    {({activeKey, toggleActive}) => {
                                                        return (
                                                            <div>
                                                                <h4 className="cmds-heading-sub-title">
                                                                    <button
                                                                        aria-controls="formsKey"
                                                                        aria-expanded={activeKey.formsKey}
                                                                        onClick={toggleActive('formsKey')}
                                                                        style={{color: 'currentColor'}}
                                                                    >
                                                                        Forms
                                                                    </button>
                                                                </h4>
                                                                {activeKey.formsKey && (
                                                                    <ul id="formsKey">
                                                                        {sortedComponents.map((x, index) => {
                                                                            if (x.category === 'forms') {
                                                                                return (
                                                                                    <li key={`nav-menu-${index}`}>
                                                                                        <NavLink activeClassName="is-active"
                                                                                            to={`/${x.folderName}`}>
                                                                                            {x.name}
                                                                                        </NavLink>
                                                                                    </li>
                                                                                );
                                                                            }
                                                                        })}
                                                                    </ul>
                                                                )}
                                                            </div>
                                                        );
                                                    }}
                                                </ReactToggleActive>
                                            </li>
                                            {sortedComponents.map((x, index) => {
                                                if (!x.category) {
                                                    return (
                                                        <li key={`nav-menu-${index}`}>
                                                            <NavLink activeClassName="is-active"
                                                                to={`/${x.folderName}`}>
                                                                {x.name}
                                                            </NavLink>
                                                        </li>
                                                    );
                                                }
                                            })}
                                        </ul>
                                    )}
                                </div>
                            );
                        }}
                    </ReactToggleActive>
                    <ReactToggleActive>
                        {({activeKey, toggleActive}) => {
                            return (
                                <div>
                                    <h4 className="cmds-heading-sub-title">
                                        <button
                                            aria-controls="utilityKey"
                                            aria-expanded={activeKey.utilityKey}
                                            onClick={toggleActive('utilityKey')}
                                            style={{color: 'currentColor'}}
                                        >
                                            CSS Utilities
                                        </button>
                                    </h4>
                                    {activeKey.utilityKey && (
                                        <ul id="utilityKey">
                                            <li>
                                                <NavLink activeClassName="is-active"
                                                    to="/visibility">
                                                    Visibility
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink activeClassName="is-active"
                                                    to="/break-word">
                                                    Break word
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink activeClassName="is-active"
                                                    to="/layering">
                                                    Layering
                                                </NavLink>
                                            </li>
                                            <li>
                                                <NavLink activeClassName="is-active"
                                                    to="/opacity">
                                                    Opacity
                                                </NavLink>
                                            </li>
                                        </ul>
                                    )}
                                </div>
                            );
                        }}
                    </ReactToggleActive>
                </div>
            </Menu>
        </div>
    );
};

export {Sidebar};
