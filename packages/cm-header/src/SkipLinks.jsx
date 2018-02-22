import React from 'react';

const I18N = {
    MAIN_CONTENT: 'Skip to main content',
    PRIMARY_NAVIGATION: 'Skip to primary navigation',
    SECONDARY_NAVIGATION: 'Skip to section navigation',
};

const LINKS = {
    MAIN_CONTENT: '#main',
    PRIMARY_NAVIGATION: '#primary-navigation',
    SECONDARY_NAVIGATION: '#secondary-navigation-section',
};

const SkipLinks = () => (
    <ul className="h-hide-visually"
        id="skip-links"
        tabIndex="-1"
    >
        <li>
            <a href={LINKS.PRIMARY_NAVIGATION}>{I18N.PRIMARY_NAVIGATION}</a>
        </li>
        <li>
            <a href={LINKS.SECONDARY_NAVIGATION}>{I18N.SECONDARY_NAVIGATION}</a>
        </li>
        <li>
            <a href={LINKS.MAIN_CONTENT}>{I18N.MAIN_CONTENT}</a>
        </li>
    </ul>
);

export {SkipLinks};
