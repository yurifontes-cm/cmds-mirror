import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './SkeletonLoader.scss';

const I18N = {
    EN_US: {
        LOADING_TEXT: 'Data is loading, please wait.',
    },
};

/**
 * A placeholder for UI that is waiting for its data to load. A placeholder can be used for an entire page’s UI or for only parts of it.
 *
 * The [Spinner](/spinner) component is used when waiting on slow computations.
 *
 * SkeletonLoaders can be built with several building blocks:
 *
 * - **Section**: `.cmds-skeleton-loader__section`
 * - **Block:** `.cmds-skeleton-loader__block`
 * - **Item:** `.cmds-skeleton-loader__item`
 * - **Mask:** `.cmds-skeleton-loader__item-mask`
 *
 * Each **Section** is separated by a divider. The class `.cmds-skeleton-loader__section--no-divider` can be used to remove the divider
 * underneath a section.
 *
 * Each **Block** in a Section should have at least one Item.
 *
 * A single **Item** will represent one row in a Block. By default, the row will be animated. `div`s are used inside each Item to set up
 * the appearance of the loading animation. The basic setup is to use a `div` with width manually entered, followed by a `div` with the
 * Mask class.
 *
 * The **Mask** is used to conceal areas of the loading animation. Using inline styling, a margin should be added to the right of the
 * element to reveal the next portion of the loading animation.
 *
 * ## Multiple masks
 *
 * If you are using multiple masks, wrap the Item with a `div` with the class
 * `.cmds-skeleton-loader__item--multi-masks`.
 */
class SkeletonLoader extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isrequired,
    };

    render() {
        const {
            children,
        } = this.props;

        const sectionClassList = classNames({
            'cmds-skeleton-loader__section': true,
        });

        return (
            <div className="cmds-skeleton-loader">
                <p
                    aria-live="polite"
                    className="cmds-g-visuallyhidden"
                    role="status"
                >
                    {I18N.EN_US.LOADING_TEXT}
                </p>
                <div aria-hidden="true">
                    {children}
                </div>
            </div>
        )
    }
};

export { SkeletonLoader };