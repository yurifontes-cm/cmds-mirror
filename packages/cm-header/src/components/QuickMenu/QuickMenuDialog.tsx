import React, {useEffect, useState, useReducer, useContext, useRef, forwardRef} from 'react';
import {QuickMenuResults} from './QuickMenuResults';
import {QuickMenuFooter} from './QuickMenuFooter';
import {QuickMenuSearchInput} from './QuickMenuSearchInput';
import './QuickMenuDialog.scss';

interface QuickMenuDialogProps {
    id: string;
    searchTerm: string;
    setSearchTerm: (searchString: string) => void;
    clientId: string;
    navigationItems: any[];
    searchableItems: any[];
}
const QuickMenuDialog = forwardRef(
    ({searchableItems, navigationItems, clientId, id, searchTerm, setSearchTerm}: QuickMenuDialogProps, ref: React.Ref<HTMLDialogElement>) => {
        const inputRef = useRef(null);

        const clearButtonRef = useRef(null);

        const onClearButtonClick = () => {
            setSearchTerm('');
        };

        const onInputChange = (event: React.FormEvent<HTMLInputElement>) => {
            setSearchTerm(event.currentTarget.value);
        };

        return (
            <dialog id={id} ref={ref} className="c-quick-menu-dialog js-quick-menu-dialog qa-quick-menu-dialog">
                <QuickMenuSearchInput
                    value={searchTerm}
                    clearButtonRef={clearButtonRef}
                    onClearButtonClick={onClearButtonClick}
                    inputRef={inputRef}
                    onInputChange={onInputChange}
                />
                <QuickMenuResults searchableItems={searchableItems} navigationItems={navigationItems} clientId={clientId} searchTerm={searchTerm} />

                <QuickMenuFooter />
            </dialog>
        );
    }
);

export {QuickMenuDialog};
