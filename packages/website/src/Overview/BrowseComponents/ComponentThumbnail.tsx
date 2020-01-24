import React from 'react';
import './component-thumbnail.scss';
import {Link} from 'react-router-dom';

const ComponentThumbnail = ({children, href="#", scale = '0.9', overflow = 'visible'}) => {
    return (
        <Link to={href} className="c-component-thumbnail">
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
        </Link>
    );
};

export {ComponentThumbnail};