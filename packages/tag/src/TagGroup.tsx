import React from 'react';

interface TagGroupProps {
    /**
     * Contents of the TagGroup. Should be Tag or TagAddButton (may contain `div` elements as wrappers).
     */
    children: React.ReactNode;
}

const TagGroup = ({children}: TagGroupProps) => {
    return <div className="cmds-tag-group">{children}</div>;
};

export {TagGroup};
