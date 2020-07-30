import React, {useEffect, useState} from 'react';
import './Stage.css';

interface Stage {
    children: React.ReactNode;
}

const Stage = ({children}: Stage) => {
    return (
        <div className="cmds-docs-stage">
            <div className="cmds-docs-stage__inner">{children}</div>
        </div>
    );
};

export {Stage};
