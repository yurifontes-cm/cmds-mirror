import React from 'react';
import {IconSearch} from './IconSearch';
import classNames from 'classnames';
import './QuickMenuSearchButton.scss';

interface QuickMenuSearchButtonProps {
    isDirect: boolean;
}
const QuickMenuSearchButton = ({isDirect}: QuickMenuSearchButtonProps) => {

    const handleSearchClick = () => {
        // we can't garauntee we will open the search dialog so we're going to attach with a query selector:
        const quickMenu = document.querySelector('.js-quick-menu-dialog') as HTMLDialogElement;

        if (quickMenu) {
            quickMenu.showModal();
        }
    }

    return (
        <button
            className={classNames({
            'cmds-quick-menu-search-button': true,
            'cmds-quick-menu-search-button--direct': isDirect,

        })} type="button" onClick={handleSearchClick}>
            <IconSearch />
        </button>
    )
}

export {QuickMenuSearchButton};