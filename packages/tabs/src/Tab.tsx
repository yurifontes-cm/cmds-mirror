import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

interface Props {
    children: React.ReactNode | React.ReactNode[];
    id: string;
    supplementaryText?: string;
    title: string;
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
    };

    render() {
        const {children, id, supplementaryText, title, ...props} = this.props;

        return (
            <div aria-labelledby={`tab-name-${id}`} className={`cmds-tabs__panel qa-tab-${id}`} id={`tab-${id}`} role="tabpanel" {...props}>
                {children}
            </div>
        );
    }
}

export {Tab};
