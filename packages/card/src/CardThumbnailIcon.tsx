import React, {PureComponent} from 'react';

interface CardProps {
    /**
     * Child elements for the thumbnail area of the Card.
     */
    children: React.ReactNode | React.ReactNode[];
}

class CardThumbnailIcon extends PureComponent<CardProps> {
    render() {
        const {children} = this.props;

        return (
            <div className="cmds-card__thumbnail-icon-wrapper">
                {children}
            </div>
        )
    }
}

export { CardThumbnailIcon };
