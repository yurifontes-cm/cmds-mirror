import React from 'react';
import {IconButton} from '@cmds/button';
import {SearchIcon} from '@cmds/icon';

interface TriggerProps {
    onClick: (event: React.FormEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
}

const Trigger = ({onClick}: TriggerProps) => {
    return (
        <IconButton appearance="simple" id="search-icon-button" onClick={onClick} iconTitle="Search">
            <SearchIcon size="16" />
        </IconButton>
    );
};

export {Trigger};
