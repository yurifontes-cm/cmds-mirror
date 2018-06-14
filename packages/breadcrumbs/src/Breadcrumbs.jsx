import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import './Breadcrumbs.scss';

const I18N = {
    ASSISTIVE_TEXT: {
        BREADCRUMBS: 'You are here: ',
    }
};

/**
 * A navigational aid that shows a user’s location in the application, relative to their original entry point. A user can step back to any
 * point they choose.
 */
class Breadcrumbs extends PureComponent {
    static propTypes = {
        /**
         * The breadcrumb’s data, as an array of objects.
         */
        data: PropTypes.arrayOf(
            PropTypes.shape({
                /**
                 * The text for a breadcrumb item.
                 */
                displayValue: PropTypes.string.isRequired,
                /**
                 * A unique id for a breadcrumb item.
                 */
                id: PropTypes.string.isRequired,
                /**
                 * Adds a breadcrumb item URL.
                 */
                url: PropTypes.string,
            })
        ).isRequired,
    };

    render() {
        const {
            children,
            className,
            data,
        } = this.props;

        const classList = classNames({
            'cmds-breadcrumbs': true,
        }, className);

        return (
            <div>
                <nav role="navigation">
                    <span className="cmds-g-visuallyhidden">
                        {I18N.BREADCRUMBS}
                    </span>
                    <ol
                        className={classList}
                        itemScope={true}
                        itemType="http://schema.org/BreadcrumbList"
                    >
                        {
                            data.map((item, i) => (
                                <li
                                    className="cmds-breadcrumbs__item"
                                    itemProp="itemListElement"
                                    itemScope={true}
                                    itemType="http://schema.org/ListItem"
                                    key={item.id}
                                >
                                    {
                                        item.url ?
                                            <a
                                                href={item.url}
                                                itemProp="item"
                                            >
                                                <span itemProp="name">{item.displayValue}</span>
                                            </a> :
                                            <span itemProp="name">{item.displayValue}</span>
                                    }
                                    <meta
                                        content={i + 1}
                                        itemProp="position"
                                    />
                                </li>
                            ))
                        }
                    </ol>
                </nav>
            </div>
        )
    }
};

export { Breadcrumbs };
