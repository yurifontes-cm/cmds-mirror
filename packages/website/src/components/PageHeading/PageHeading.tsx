import React, {useEffect, useState} from 'react';
import './PageHeading.css';

interface PageHeadingProps {
    title: string;
    introduction?: React.ReactNode;
}

const PageHeading = ({title, introduction}: PageHeadingProps) => {
    return (
        <div className="cmds-docs-page-heading">
            <h1 className="cmds-docs-page-heading__title">{title}</h1>
            {introduction && <p className="cmds-docs-page-heading__introduction">{introduction}</p>}
        </div>
    );
};

export {PageHeading};
