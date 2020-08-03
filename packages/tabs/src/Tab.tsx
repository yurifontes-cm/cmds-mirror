import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';
import classNames from 'classnames';

interface Props {
    children: React.ReactNode | React.ReactNode[];
    id: string;
    supplementaryText?: string;
    title: string;
    topSpacing?: 'none';
}

/**
 * Individual Tab for the Tabs component.
 */
class Tab extends PureComponent<Props> {
    static propTypes = {
        /**
         * Contents of the Tab.
         */
        children: PropTypes.node.isRequired,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Optional supplementary text for the Tab, which will display under the title.
         */
        supplementaryText: PropTypes.string,
        /**
         * Title for the component. Will display as the Tab text.
         */
        title: PropTypes.string,
        /**
         * Set Tab top spacing. The Tab has has top spacing by default; `none` will turn it off.
         */
        topSpacing: PropTypes.oneOf(['none']),
    };

    render() {
        const {children, id, supplementaryText, title, topSpacing, ...props} = this.props;

        const classList = classNames(
            {
                'cmds-tabs__panel': true,
                [`qa-tab-${id}`]: true,
                [`cmds-tabs__panel--top-spacing-${topSpacing}`]: topSpacing,
            }
        );

        return (
            <div
                aria-labelledby={`tab-name-${id}`}
                className={classList}
                id={`tab-${id}`}
                role="tabpanel"
                {...props}
            >
                {children}
            </div>
        );
    }
}

export {Tab};
