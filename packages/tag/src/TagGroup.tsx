import React from 'react';

interface TagGroupProps {
    children: React.ReactNode;
}

const TagGroup = ({children}: TagGroupProps) => {
    return <div className="cmds-tag-group">{children}</div>;
};

export {TagGroup};
