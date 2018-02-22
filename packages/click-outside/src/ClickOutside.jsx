import React, {Component} from 'react';
import PropTypes from 'prop-types';

class ClickOutside extends Component {
    static propTypes = {
        /**
         * A callback function that is triggered from a child component.
         */
        callback: PropTypes.func.isRequired,
        /**
         * Child elements.
         */
        children: PropTypes.node.isRequired,
        /**
         * Exclude an element from firing the callback by passing in its id.
         * Useful if you have something else that you don't want to immediately close the element
         */
        excludeIds: PropTypes.arrayOf(PropTypes.string),
    };

    static defaultProps = {
        callback: () => {},
    };

    componentDidMount() {
        window.addEventListener('mousedown', this.invokeCallback, false);
        window.addEventListener('touchstart', this.invokeCallback, false);
    }

    componentWillUnmount() {
        window.removeEventListener('mousedown', this.invokeCallback);
        window.removeEventListener('touchstart', this.invokeCallback);
    }

    invokeCallback = e => {
        const {callback, excludeIds = []} = this.props;

        const {target} = e;

        const hasExcludedId = excludeIds.some(id => target.closest(`#${id}`));

        if (hasExcludedId) {
            return undefined;
        }

        return callback();
    };

    preventClose = e => {
        e.stopPropagation();
    };

    render() {
        const {children} = this.props;

        return (
            <div className="c-click-outside"
                onMouseDown={this.preventClose}
                onTouchStart={this.preventClose}
                role="presentation"
            >
                {children}
            </div>
        );
    }
}

export {ClickOutside};
