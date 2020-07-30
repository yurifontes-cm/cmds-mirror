import React from 'react';
import './BrowseThumbnail.css';

interface BrowseThumbnail {
    title: string;
}

const BrowseThumbnail = ({title}: BrowseThumbnail) => {
    return (
        <div className="cmds-docs-browse-thumbnail">
            <div className="cmds-docs-browse-thumbnail__background">

            </div>

            <h3 className="cmds-docs-browse-thumbail__title">
                {title}
            </h3>
            
        </div>
    )
}

export {BrowseThumbnail};