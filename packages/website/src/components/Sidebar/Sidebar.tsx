import React from 'react';
import {NavLink} from 'react-router-dom';
import {withRouter} from 'react-router';
import {CategoryHeading} from './CategoryHeading';
import {overviewRoutes} from './overviewRoutes';
import {foundationRoutes} from './foundationRoutes';
import {layoutRoutes} from './layoutRoutes';
import {utilityRoutes} from './utilityRoutes';
import {navigationRoutes} from './navigationRoutes';

import {copyRoutes} from './copyRoutes';
import {Logo} from './Logo';
import {Spacing} from '@cmds/spacing';

const toggleSidebar = () => {
    const docsApp = document.querySelector('.c-docs-app');
    const sidebarToggle = document.querySelector('.c-sidebar-toggle');

    docsApp.classList.toggle('is-full-screen');
    sidebarToggle.classList.toggle('is-on');
};

const createHashMapFromRoutes = (routesArray, key) =>
    routesArray.reduce((acc, curr) => {
        const {folderName} = curr;

        return {
            ...acc,
            [folderName]: key,
        };
    }, {});

const copyKeys = createHashMapFromRoutes(copyRoutes, 'copy');

const foundationKeys = createHashMapFromRoutes(foundationRoutes, 'foundation');

const layoutKeys = createHashMapFromRoutes(layoutRoutes, 'layout');

const utilityKeys = createHashMapFromRoutes(utilityRoutes, 'utilities');

const overviewKeys = createHashMapFromRoutes(overviewRoutes, 'overview');

const navigationKeys = createHashMapFromRoutes(navigationRoutes, 'navigation');

const routesGroupedByPathName = {
    ...copyKeys,
    ...foundationKeys,
    ...layoutKeys,
    ...utilityKeys,
    ...overviewKeys,
    ...navigationKeys,
};

const sortComponents = (componentList) => componentList.concat().sort((a, b) => (a.name < b.name ? -1 : 1));

class SidebarApp extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            activeKeys: {},
        };
    }

    componentDidMount() {
        this.setSidebarActive();
    }

    componentDidUpdate(prevProps) {
        this.setSidebarActive(prevProps);
    }

    setSidebarActive = (prevProps = {}) => {
        const {location, componentCategories} = this.props;


        const {location: prevLocation} = prevProps;
    
        const {pathname} = location;

        const categorized = {
            ...routesGroupedByPathName,
            ...componentCategories,
        };

        const [firstSlash, pathPrefix] = pathname.split('/');

        const currentCategory = `/${pathPrefix}`;

        const activeCategory = categorized[currentCategory];

        const hasLocationChanged = prevLocation !== location;

        if (hasLocationChanged) {
            this.setState(() => {
                return {
                    activeKeys: {
                        [activeCategory]: true,
                    },
                };
            });
        }
    }

    toggleActiveKey = (key) => () => {
        this.setState((currentState) => {
            const {activeKeys} = currentState;
    
            const currentKey = activeKeys[key];

            return {
                activeKeys: {
                    ...activeKeys,
                    [key]: !currentKey,
                },
            };
        });
    };

    render() {
        const {docs} = this.props;
        const {activeKeys} = this.state;

        const components = [...docs];
        const sortedComponents = sortComponents(components);

        const componentsWithoutChildren = sortedComponents.filter(({isChildComponent}) => isChildComponent === false);

        return (
            <React.Fragment>
                <button className="c-sidebar-toggle" onClick={toggleSidebar} type="button">
                    <span className="c-sidebar-toggle__icon">×</span>
                    <span className="c-sidebar-toggle__icon-menu">🍔</span>
                </button>
                <div className="c-sidebar">
                    <div>
                        <h2 className="cmds-heading-sub-title">
                            <div className="c-sidebar__logo">
                                <NavLink to="/" style={{color: '#111'}} title="cmds home">
                                    <Logo />
                                </NavLink>
                            </div>
                        </h2>
                    </div>

                    <div className="c-sidebar__menus cmds-spacing--auto-large">
                        <h3 className="c-sidebar__heading-components">Cmds</h3>
                        <div style={{'border-bottom': '1px solid #ddd', 'padding-bottom': '1rem'}}>
                            <ul>
                                <li>
                                    <NavLink
                                        activeClassName="is-active"
                                        style={{marginLeft: '0px'}}
                                        className="c-sidebar__link"
                                        to="/browse">
                                        Browse
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        activeClassName="is-active"
                                        style={{marginLeft: '0px'}}
                                        className="c-sidebar__link"
                                        to="/getting-started">
                                        Getting started
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        activeClassName="is-active"
                                        style={{marginLeft: '0px'}}
                                        className="c-sidebar__link"
                                        to="/status">
                                        Component status
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink
                                        activeClassName="is-active"
                                        style={{marginLeft: '0px'}}
                                        className="c-sidebar__link"
                                        to="/variables">
                                        Variables
                                    </NavLink>
                                </li>
                            </ul>
                        </div>
                        {/* <div>
                            <CategoryHeading
                                activeKey={activeKeys.overview}
                                ariaControls="list-overview"
                                onClick={this.toggleActiveKey('overview')}>
                                Overview
                            </CategoryHeading>
                            {activeKeys.overview && (
                                <ul id="list-overview" className="c-sidebar__category-list">
                                    {overviewRoutes.map(({name, folderName}) => (
                                        <li key={folderName}>
                                            <NavLink
                                                activeClassName="is-active"
                                                className="c-sidebar__link"
                                                exact={true}
                                                to={folderName}>
                                                {name}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div> */}
                        <div>
                            <CategoryHeading
                                activeKey={activeKeys.foundation}
                                ariaControls="list-foundation"
                                onClick={this.toggleActiveKey('foundation')}>
                                Foundation
                            </CategoryHeading>
                            {activeKeys.foundation && (
                                <ul id="list-foundation" className="c-sidebar__category-list">
                                    {foundationRoutes.map(({name, folderName}) => (
                                        <li key={folderName}>
                                            <NavLink
                                                activeClassName="is-active"
                                                className="c-sidebar__link"
                                                exact={true}
                                                to={folderName}>
                                                {name}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <div>
                            <CategoryHeading
                                activeKey={activeKeys.layout}
                                ariaControls="list-layout"
                                onClick={this.toggleActiveKey('layout')}>
                                Layout
                            </CategoryHeading>
                            {activeKeys.layout && (
                                <ul id="list-layout" className="c-sidebar__category-list">
                                    {layoutRoutes.map(({name, folderName}) => (
                                        <li key={folderName}>
                                            <NavLink
                                                className="c-sidebar__link"
                                                activeClassName="is-active"
                                                to={folderName}>
                                                {name}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <div>
                            <CategoryHeading
                                activeKey={activeKeys.utilities}
                                ariaControls="list-utilities"
                                onClick={this.toggleActiveKey('utilities')}>
                                CSS Utilities
                            </CategoryHeading>
                            {activeKeys.utilities && (
                                <ul id="list-utilities" className="c-sidebar__category-list">
                                    {utilityRoutes.map(({name, folderName}) => (
                                        <li key={folderName}>
                                            <NavLink
                                                className="c-sidebar__link"
                                                activeClassName="is-active"
                                                to={folderName}>
                                                {name}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <div>
                            <CategoryHeading
                                activeKey={activeKeys.copy}
                                ariaControls="list-copy"
                                onClick={this.toggleActiveKey('copy')}>
                                Writing
                            </CategoryHeading>
                            {activeKeys.copy && (
                                <ul id="list-copy" className="c-sidebar__category-list">
                                    {copyRoutes.map(({name, folderName}) => (
                                        <li key={folderName}>
                                            <NavLink
                                                className="c-sidebar__link"
                                                activeClassName="is-active"
                                                to={folderName}>
                                                {name}
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                        <div>
                            <CategoryHeading
                                activeKey={activeKeys.structure}
                                ariaControls="list-structure"
                                onClick={this.toggleActiveKey('structure')}>
                                Structure
                            </CategoryHeading>
                            {activeKeys.structure && (
                                <ul id="list-structure" className="c-sidebar__category-list">
                                    {componentsWithoutChildren
                                        .filter(({category}) => category === 'structure')
                                        .map((x) => {
                                            return (
                                                <li key={x.folderName}>
                                                    <NavLink
                                                        className="c-sidebar__link"
                                                        activeClassName="is-active"
                                                        to={`/${x.folderName}`}>
                                                        {x.name}
                                                    </NavLink>
                                                </li>
                                            );
                                        })}
                                </ul>
                            )}
                        </div>
                        <div>
                            <CategoryHeading
                                activeKey={activeKeys.forms}
                                ariaControls="list-forms"
                                onClick={this.toggleActiveKey('forms')}>
                                Forms
                            </CategoryHeading>
                            {activeKeys.forms && (
                                <ul id="formsKey" className="c-sidebar__category-list">
                                    {componentsWithoutChildren
                                        .filter(({category}) => category === 'forms')
                                        .map((x) => {
                                            return (
                                                <li key={x.folderName}>
                                                    <NavLink
                                                        className="c-sidebar__link"
                                                        activeClassName="is-active"
                                                        to={`/${x.folderName}`}>
                                                        {x.name}
                                                    </NavLink>
                                                </li>
                                            );
                                        })}
                                </ul>
                            )}
                        </div>
                        <div>
                            <CategoryHeading
                                activeKey={activeKeys['feedback-indicators']}
                                ariaControls="list-feedback"
                                onClick={this.toggleActiveKey('feedback-indicators')}>
                                Feedback indicators
                            </CategoryHeading>
                            {activeKeys['feedback-indicators'] && (
                                <ul id="list-feedback" className="c-sidebar__category-list">
                                    {componentsWithoutChildren
                                        .filter(({category}) => category === 'feedback-indicators')
                                        .map((x) => {
                                            return (
                                                <li key={x.folderName}>
                                                    <NavLink
                                                        className="c-sidebar__link"
                                                        activeClassName="is-active"
                                                        to={`/${x.folderName}`}>
                                                        {x.name}
                                                    </NavLink>
                                                </li>
                                            );
                                        })}
                                </ul>
                            )}
                        </div>
                        <div>
                            <CategoryHeading
                                activeKey={activeKeys['icons-labels']}
                                ariaControls="list-icons-labels"
                                onClick={this.toggleActiveKey('icons-labels')}>
                                Icons &amp; labels
                            </CategoryHeading>

                            {activeKeys['icons-labels'] && (
                                <ul id="list-icons-labels" className="c-sidebar__category-list">
                                    {componentsWithoutChildren
                                        .filter(({category}) => category === 'icons-labels')
                                        .map((x) => {
                                            return (
                                                <li key={x.folderName}>
                                                    <NavLink
                                                        className="c-sidebar__link"
                                                        activeClassName="is-active"
                                                        to={`/${x.folderName}`}>
                                                        {x.name}
                                                    </NavLink>
                                                </li>
                                            );
                                        })}
                                </ul>
                            )}
                        </div>
                        <div>
                            <CategoryHeading
                                activeKey={activeKeys.overlays}
                                ariaControls="list-overlays"
                                onClick={this.toggleActiveKey('overlays')}>
                                Overlays
                            </CategoryHeading>

                            {activeKeys.overlays && (
                                <ul id="list-overlays" className="c-sidebar__category-list">
                                    {componentsWithoutChildren
                                        .filter(({category}) => category === 'overlays')
                                        .map((x) => {
                                            return (
                                                <li key={x.folderName}>
                                                    <NavLink
                                                        className="c-sidebar__link"
                                                        activeClassName="is-active"
                                                        to={`/${x.folderName}`}>
                                                        {x.name}
                                                    </NavLink>
                                                </li>
                                            );
                                        })}
                                </ul>
                            )}
                        </div>
                        <div>
                            <CategoryHeading
                                activeKey={activeKeys['data-visualization']}
                                ariaControls="list-data-visualization"
                                onClick={this.toggleActiveKey('data-visualization')}>
                                Data visualization
                            </CategoryHeading>

                            {activeKeys['data-visualization'] && (
                                <ul id="list-data-visualization" className="c-sidebar__category-list">
                                    {componentsWithoutChildren
                                        .filter(({category}) => category === 'data-visualization')
                                        .map((x) => {
                                            return (
                                                <li key={x.folderName}>
                                                    <NavLink
                                                        className="c-sidebar__link"
                                                        activeClassName="is-active"
                                                        to={`/${x.folderName}`}>
                                                        {x.name}
                                                    </NavLink>
                                                </li>
                                            );
                                        })}
                                </ul>
                            )}
                        </div>
                        <div>
                            <CategoryHeading
                                activeKey={activeKeys['navigation']}
                                ariaControls="list-navigation"
                                onClick={this.toggleActiveKey('navigation')}>
                                Navigation
                            </CategoryHeading>

                            {activeKeys['navigation'] && (
                                <ul id="list-navigation" className="c-sidebar__category-list">
                                    {componentsWithoutChildren
                                        .filter(({category}) => category === 'navigation')
                                        .map((x) => {
                                            return (
                                                <li key={x.folderName}>
                                                    <NavLink
                                                        className="c-sidebar__link"
                                                        activeClassName="is-active"
                                                        to={`/${x.folderName}`}>
                                                        {x.name}
                                                    </NavLink>
                                                </li>
                                            );
                                        })}
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </React.Fragment>
        );
    }
}

const Sidebar = withRouter(SidebarApp);

export {Sidebar};
