import React, {useEffect, useState} from 'react';
import {Input} from '@cmds/input';
import {SearchIcon} from '@cmds/icon';
import './Search.css';

interface Search {
    label: string;
    hideLabel?: boolean;
    placeholder?: string;
    onChange: (event: React.FormEvent<HTMLInputElement>) => void;
    value?: string;
    id: string;
    onClick?: () => void;
}

const Search = ({label, hideLabel, placeholder, onChange = () => {}, value, id, onClick = () => {}}: Search) => {
    return (
        <div className="cmds-docs-search-sticky">
            <div className="cmds-docs-search">
                <div>
                    <Input
                        onChange={onChange}
                        iconSlotLeft={
                            <button className="cmds-docs-search__button" type="button" onClick={onClick}>
                                <SearchIcon size="16" />
                            </button>
                        }
                        placeholder={placeholder}
                        hideLabel={hideLabel}
                        label={label}
                        id={id}
                        value={value}
                    />
                </div>
            </div>
        </div>
    );
};

export {Search};
