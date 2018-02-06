import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';

class ElementOrdering extends PureComponent {
    static propTypes = {
        /** Direction of ordering, ascending starts from lowest, descending from highest, defaults to true */
        ascending: PropTypes.bool,
        /** Children of the component */
        children: PropTypes.node,
        /** Key in which the ordering will be performed, defaults to 'order' */
        orderBy: PropTypes.string,
        /** The wrapping element, such as 'ul' or 'div', defaults to div */
        Tag: PropTypes.string,
    };

    static defaultProps = {
        ascending: true,
        orderBy: 'order',
        Tag: 'div',
    };

    render() {
        const {children, className, orderBy, id, Tag, ascending} = this.props;

        return (
            <Tag className={className}
                id={id}
            >
                {React.Children.toArray(children)
                    .concat()
                    .sort((a, b) => (ascending ? a.props[orderBy] - b.props[orderBy] : b.props[orderBy] - a.props[orderBy]))
                    .map((child, index) => {
                        return React.cloneElement(child, {
                            componentIndex: index,
                        });
                    })}
            </Tag>
        );
    }
}

export {ElementOrdering};
