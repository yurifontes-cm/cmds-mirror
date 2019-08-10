import React from 'react';
import {Menu} from '@cmds/menu';
import {NavLink} from 'react-router-dom';
import {ReactToggleActive} from '@cm-utils/react-toggle-active';
import {SiteSearch} from '~components/SiteSearch';

const sidebarToggle = () => {
    const sidebar = document.querySelector('.c-sidebar');
    const sidebarToggle = document.querySelector('.c-sidebar-toggle');

    sidebar.classList.toggle('is-closed');
    sidebarToggle.classList.toggle('is-on')
}

const sortComponents = componentList => componentList.concat().sort((a, b) => (a.name < b.name ? -1 : 1));

const Sidebar = ({docs}) => {
    const components = [...docs];
    const sortedComponents = sortComponents(components);

    return (
        <React.Fragment>
            <button
                className="c-sidebar-toggle"
                onClick={sidebarToggle}
                type="button"
            >
                <span className="c-sidebar-toggle__icon">
                    ×
                </span>
                <span className="c-sidebar-toggle__icon-menu">
                    🍔
                </span>
            </button>
            <div className="c-sidebar">
                    <div>
                        <h2 className="cmds-heading-sub-title">
                            <div className="c-sidebar__logo">
                            <NavLink to="/" style={{color: '#111'}} title="cmds home">
                                <svg height="20"
                                    viewBox="0 0 22 14"
                                    width="30"
                                    xmlns="https://www.w3.org/2000/svg">
                                    <g fill="currentColor"
                                        fillRule="evenodd">
                                        {/* eslint-disable-next-line */}
                                        <path d="M21.77.344c-.264-.355-.783-.442-1.16-.193L.157 13.64c.15.2.4.334.682.333h20.248c.46 0 .834-.35.834-.785V.782c-.003-.152-.052-.304-.15-.438M1.32.15C.942-.097.423-.01.158.344.058.477.01.63.008.78v12.43L9.745 5.7 1.32.15" />
                                    </g>
                                </svg>
                            </NavLink>
                        </div>
                        </h2>
                        
                    </div>

                    <div className="c-sidebar__menus cmds-spacing--auto-large">
                        <h3 className="c-sidebar__heading-components">
                            Components
                        </h3>
                        <ReactToggleActive>
                            {({activeKey, toggleActive}) => {
                                return (
                                    <div>
                                        <h4>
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
                                                    <NavLink activeClassName="is-active"
                                                        className="normal"
                                                        exact={true}
                                                        to="/typography">
                                                        Typography
                                                    </NavLink>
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
                                                <li>
                                                    <NavLink activeClassName="is-active"
                                                        to="/variables">
                                                        Variables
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
                                        <h4>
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
                        <ReactToggleActive>
                            {({activeKey, toggleActive}) => {
                                return (
                                    <div>
                                        <h4>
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
                        <ReactToggleActive>
                            {({activeKey, toggleActive}) => {
                                return (
                                    <div>
                                        <h4>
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
                        <ReactToggleActive>
                            {({activeKey, toggleActive}) => {
                                return (
                                    <div>
                                        <h4>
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
                                        <h4>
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
            </div>
        </React.Fragment>
    );
};

export {Sidebar};
