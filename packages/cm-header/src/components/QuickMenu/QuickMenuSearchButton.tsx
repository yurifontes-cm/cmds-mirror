import React from 'react';
import {IconSearch} from './IconSearch';

const QuickMenuSearchButton = () => {

    const handleSearchClick = () => {
        // we can't garauntee we will open the search dialog so we're going to attach with a query selector:
        const quickMenu = document.querySelector('.js-quick-menu-dialog') as HTMLDialogElement;

        if (quickMenu) {
            quickMenu.showModal();
        }
    }

    return (
        <button type="button" onClick={handleSearchClick}>
            <IconSearch />
        </button>
    )
}

export {QuickMenuSearchButton};