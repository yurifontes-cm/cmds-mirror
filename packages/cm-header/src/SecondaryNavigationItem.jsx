import React from 'react';
import classNames from 'classnames';

const SecondaryNavigationItem = ({active, divider, qaHook, name, link}) => {
    return (
        <li
            className={classNames({
                'c-drop-down-menu__divider': divider,
                'c-drop-down-menu__list-item': true,
            })}
            key={link}
        >
            <a
                className={classNames({
                    'c-drop-down-menu__link': true,
                    'is-active': active,
                    [`qa-drop-down-menu-list-link-${qaHook ? qaHook : name}`]: true,


                })}
                href={link}
                tabIndex="0"
            >
                {name}
            </a>
        </li>
    );
};

export {SecondaryNavigationItem};
