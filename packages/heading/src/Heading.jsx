import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Heading.scss';

/**
 * A HTML heading element (typically `<h1>`, `<h2>`, etc. through to `<h6>`) that has four types of headings to choose from:
 *
 * - Headline
 * - Headline large
 * - Sub title _(the default)_
 * - Title
 *
 * The purpose of the heading type is to alter the visual appearance of a heading without changing its semantic value. The `rank` property
 * should be used if the document hierarchy is known.
 *
 * An optional supplementary line of text can render underneath a heading.
 */

class Heading extends PureComponent {
    static propTypes = {
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Allows the user to extend the classes of the heading.
         */
        className: PropTypes.string,
        /**
         * The heading ranking to apply: 1-6 (i.e. `<h1>` through to `<h6>`)
         */
        rank: PropTypes.oneOf([
            1,
            2,
            3,
            4,
            5,
            6,
        ]),
        /**
         * The supplementary text.
         */
        supplementaryText: PropTypes.string,
        /**
         * The heading type.
         */
        type: PropTypes.oneOf([
            'headline',
            'headline-large',
            'sub-title',
            'title',
        ]),
    };

    static defaultProps = {
        rank: 2,
        type: 'sub-title',
    }

    render() {
        const {
            children,
            className,
            rank,
            supplementaryText,
            type,
            ...props
        } = this.props;

        const classList = classNames({
            [`cmds-heading-${type}`]: type,
        }, className);

        const Tag = rank > 6 ? 'h6' : `h${rank}`;

        return (
            <div>
                {
                    supplementaryText ?
                        <header>
                            <Tag
                                className={classList}
                                {...props}
                            >
                                {children}
                            </Tag>
                            <p className="cmds-heading-supplementary">
                                {supplementaryText}
                            </p>
                        </header> :
                        <Tag
                            className={classList}
                            {...props}
                        >
                            {children}
                        </Tag>
                }
            </div>
        );
    }
}

export {Heading};
