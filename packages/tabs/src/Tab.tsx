import PropTypes from 'prop-types';
import React, {PureComponent} from 'react';

interface Props {
    className?: string;
    children: React.ReactElement<HTMLElement>[] | React.ReactElement<HTMLElement> | JSX.Element | JSX.Element[];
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
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * A unique identifier for the component.
         */
        id: PropTypes.string.isRequired,
        /**
         * Supplementary text for the Tab. Will display under the Title. Optional.
         */
        supplementaryText: PropTypes.string,
        /**
         * Title for the Tab.
         */
        title: PropTypes.string
    };

    render() {
        const {children, className, id, supplementaryText, title, ...props} = this.props;

        return (
            <div aria-labelledby={`tab-name-${id}`} className="cmds-tabs__panel" id={`tab-${id}`} role="tabpanel" tabIndex={0} {...props}>
                {children}
            </div>
        );
    }
}

export {Tab};
