import React from 'react';
import classNames from 'classnames';
import {Icon} from '@cmds/icon';

const ClientMenuItem = ({name, id}) => {
    return (
        <li className="c-drop-down-menu__list-item"
            role="presentation"
        >
            <a className="c-drop-down-menu__link"
                href={`/?ID=${id}`}
                tabIndex="0"
            >
                {name}
            </a>
        </li>
    );
};

const ClientMenu = ({clients}) => {
    return (
        <div
            className="c-drop-down-menu c-drop-down-menu--agency-admin c-drop-down-menu-container__target is-visible"
            id="menu-button-target-1"
        >
            <ul className="c-drop-down-menu__list  js-menu-button-filter-results">
                {clients.map(({id, name}) => (<ClientMenuItem id={id}
                    key={id}
                    name={name}
                                              />))}
            </ul>
            <span className="c-drop-down-menu__arrow">
                <Icon className="c-drop-down-menu__arrow-svg"
                    viewBox="0 0 12 6"
                >
                    <polygon points="6 0 12 6 0 6" />
                </Icon>
                <span className="c-drop-down-menu__arrow-svg-overlap" />
            </span>
        </div>
    );
};

export {ClientMenu};
