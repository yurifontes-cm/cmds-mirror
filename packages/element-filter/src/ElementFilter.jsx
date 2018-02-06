import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';

class ElementFilter extends PureComponent {
    static propTypes = {
        /** Children which the filter will apply to */
        children: PropTypes.node,
        /** Prop name to filter by, defaults to enabled, each child needs this defined */
        filterProp: PropTypes.string,
        /** Tag to wrap the children in, defaults to div */
        Tag: PropTypes.string,
    };

    static defaultProps = {
        className: '',
        filterProp: 'enabled',
        id: '',
        Tag: 'div',
    };

    render() {
        const {filterProp, className, id, children, Tag} = this.props;

        return (
            <Tag className={className}
                id={id}
            >
                {React.Children.toArray(children).filter(item => {
                    return item && (item.props[filterProp] === undefined || item.props[filterProp]);
                })}
            </Tag>
        );
    }
}

export {ElementFilter};
