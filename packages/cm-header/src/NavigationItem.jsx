import React from 'react';
import classNames from 'classnames';

const NavigationItem = ({active, name, link, qaHook}) => {
    return (
        <li>
            <a
                className={classNames({
                    'c-nav-main__link': true,
                    [`qa-nav-main-link-${qaHook ? qaHook : name}`]: true,
                    'is-active': active,
                })}
                href={link}
                title={name}
            >
                <span>{name}</span>
            </a>
        </li>
    );
};

export {NavigationItem};
