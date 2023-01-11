import React from 'react';
import './GlobalSearchForm.scss';

interface GlobalSearchFormProps {
    inputRef: any;
    onInputKeydown: (event?: React.KeyboardEvent) => void;
    onInputChange: (event?: React.FormEvent<HTMLInputElement>) => void;
    value: string;
    clearButtonRef: any;
    onClearButtonKeyDown: (event?: React.KeyboardEvent) => void;
    onClearButtonClick: () => void;
}

const GlobalSearchForm = ({
    inputRef,
    onInputKeydown,
    onInputChange,
    value,
    clearButtonRef,
    onClearButtonKeyDown,
    onClearButtonClick
}: GlobalSearchFormProps) => {
    return (
        <div className="cmds-docs-global-search-form">
            <label className="cmds-docs-visuallyhidden" htmlFor="global-search">Search the site</label>
            <input
                autoComplete="off"
                placeholder="Search the Campaign Monitor Design System"
                ref={inputRef}
                className="cmds-docs-global-search-form__input"
                id="global-search"
                onKeyDown={onInputKeydown}
                value={value}
                type="text"
                onChange={onInputChange}
            />
            <button
                ref={clearButtonRef}
                className="cmds-docs-global-search-form__button"
                onKeyDown={onClearButtonKeyDown}
                onClick={onClearButtonClick}
            >
                Clear
            </button>
        </div>
    );
}

export {GlobalSearchForm};