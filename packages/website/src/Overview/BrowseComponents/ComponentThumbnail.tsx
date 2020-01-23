import React from 'react';
import './component-thumbnail.scss';

const ComponentThumbnail = ({children, href="#", scale = '0.9', overflow = 'visible'}) => {
    return (
        <a className="c-component-thumbnail" href={href}>
            <div
                tabIndex={-1}
                className="c-component-thumbnail__frame"
                style={{
                    overflow: `${overflow}`,
                    transform: `scale(${scale})`,
                }}>
                <form style={{width: '100%'}}>
                    <fieldset disabled={true}>{children}</fieldset>
                </form>
            </div>
        </a>
    );
};

export {ComponentThumbnail};