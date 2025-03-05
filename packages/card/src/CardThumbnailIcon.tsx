import React, {PureComponent} from 'react';

interface CardProps {
    /**
     * Child elements for the thumbnail area of the Card.
     */
    children: React.ReactNode | React.ReactNode[];
}

const CardThumbnailIcon = ({children}: CardProps) => {


        return (
            <div className="cmds-card__thumbnail-icon-wrapper">
                {children}
            </div>
        )
}

export {CardThumbnailIcon};
