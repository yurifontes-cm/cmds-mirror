import React, {useEffect, useState} from 'react';
import './ComponentThumbnail.css';
import {Link} from 'react-router-dom';

interface ComponentThumbnail {
    children: React.ReactNode;
    href?: string;
    scale?: string;
    overflow?: string;
    disabled?: boolean;
}
const ComponentThumbnail = ({children, disabled = true, href = '#', scale = '0.9', overflow = 'visible'}: ComponentThumbnail) => {
    return (
        <Link to={href} className="cmds-docs-component-thumbnail">
            <div
                tabIndex={-1}
                className="cmds-docs-component-thumbnail__frame"
                style={{
                    color: `var(--cmds-g-color-text-primary)`,
                    overflow: `${overflow}`,
                    transform: `scale(${scale})`,
                }}>
                <form style={{width: '100%'}}>
                    <fieldset disabled={disabled}>{children}</fieldset>
                </form>
            </div>
        </Link>
    );
};

export {ComponentThumbnail};
