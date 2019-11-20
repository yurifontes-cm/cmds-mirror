import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {OverflowIcon} from '@cmds/icon';
import {Spinner} from '@cmds/spinner';
import './Card.scss';

interface CardProps {
    /**
     * Child elements for the thumbnail area of the Card.
     */
    children?: React.ReactNode | React.ReactNode[];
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
