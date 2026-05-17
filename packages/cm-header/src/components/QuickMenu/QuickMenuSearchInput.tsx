import React, {useRef, useState, useEffect} from 'react';
import {Icon, SearchIcon, CloseCircleIcon} from '@cmds/icon';
import './QuickMenuSearchInput.scss';

interface QuickMenuSearchInputProps {
    inputRef: React.RefObject<HTMLInputElement>;
    onInputChange: (event: React.FormEvent<HTMLInputElement>) => void;
    value: string;
    clearButtonRef: React.RefObject<HTMLButtonElement>;
    onClearButtonClick: () => void;
    onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
}

const QuickMenuSearchInput = ({
    inputRef,
    onInputChange,
    value,
    clearButtonRef,
    onClearButtonClick,
    onKeyDown,
}: QuickMenuSearchInputProps) => {
    return (
        <div className="c-quick-menu-form">
            <label className="cmds-g-visuallyhidden" htmlFor="global-search">
                Search the site
            </label>
            <input
                autoComplete="off"
                placeholder="For demo, type ‘Campaigns’"
                ref={inputRef}
                className="c-quick-menu-form__input"
                id="global-search"
                value={value}
                type="text"
                onChange={onInputChange}
                onKeyDown={onKeyDown}
            />
            {value !== '' ? (
                <button
                    ref={clearButtonRef}
                    className="c-quick-menu-form__button"
                    type="button"
                    onClick={onClearButtonClick}>
                    <CloseCircleIcon size="16" />
                </button>
            ) : null}
        </div>
    );
};

export {QuickMenuSearchInput};
