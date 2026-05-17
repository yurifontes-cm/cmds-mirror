import React from 'react';

const SkipLinks = () => {
    return (
        <ul className="h-hide-visually" id="skip-links" tabIndex={-1}>
            <li>
                <a href="#main">Skip to main content</a>
            </li>
            <li>
                <a href="#primary-navigation">Skip to primary navigation</a>
            </li>
            <li>
                <a href="#secondary-navigation-section">Skip to section navigation</a>
            </li>
        </ul>
    );
};

export {SkipLinks};
