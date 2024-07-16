import React, {useEffect, useState} from 'react';
import './Guideline.css';

interface GuidelineProps {
    title: React.ReactNode;
    children: React.ReactNode;
}

const Guideline = ({title, children}: GuidelineProps) => {
    return (
        <div className="cmds-docs-guideline cmds-docs-styled-links">
            <h2>{title}</h2>
            {children}
        </div>
    );
};

export {Guideline};
