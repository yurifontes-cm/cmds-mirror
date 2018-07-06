import React from 'react';
import {ReactElementFilter} from '@cm-utils/react-element-filter';
import classNames from 'classnames';

const generateAdditionalLinks = clientId => [
    {
        link: '/templates/',
        name: 'My templates',
        qaHook: 'templates',
    },
    {
        link: `/admin/client/settings/${clientId}`,
        name: 'Client settings',
        qaHook: 'client-settings',
    },
];

const AgencyAdditionalNavigationItem = ({name, link, qaHook}) => {
    return (
        <li>
            <a
                className={classNames({
                    'c-nav-main__link': true,
                    [`qa-drop-down-menu-list-link-${qaHook || name}`]: true,
                })}
                href={link}
            >
                <span>{name}</span>
            </a>
        </li>
    );
};

const AgencyAdditionalNavigation = ({clientId}) => {
    return (
        <nav aria-label="Sub navigation"
            className="l-grid__item"
            role="navigation"
        >
            <ReactElementFilter Tag="ul"
                className="c-nav-main"
            >
                {generateAdditionalLinks(clientId).map(({name, link, qaHook}) => {
                    return (
                        <AgencyAdditionalNavigationItem
                            key={qaHook}
                            link={link}
                            name={name}
                            qaHook={qaHook}
                        />);
                })}
            </ReactElementFilter>
        </nav>
    );
};

export {AgencyAdditionalNavigation};
