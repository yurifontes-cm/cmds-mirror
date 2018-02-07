import React from 'react';
import classNames from 'classnames';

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
        <ul className="c-drop-down-menu__list  js-menu-button-filter-results">
            {clients.map(({id, name}) => (
                <ClientMenuItem
                    id={id}
                    key={id}
                    name={name}
                />))}
        </ul>
    );
};

export {ClientMenu};
