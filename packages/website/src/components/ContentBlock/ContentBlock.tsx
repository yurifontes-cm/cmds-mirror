import React, {useEffect, useState} from 'react';

interface ContentBlock {
    title: React.ReactNode;
    content: React.ReactNode;
}
const ContentBlock = ({title, content}: ContentBlock) => {
    return (
        <div className="cmds-docs-content-block">
            <h2>{title}</h2>
            {content}
        </div>
    );
};

export {ContentBlock};
