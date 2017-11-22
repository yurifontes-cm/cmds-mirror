import classNames from 'classnames';
import PropTypes from 'prop-types';
import React, {Component} from 'react';
import './Table.scss';

class Table extends Component {
    static propTypes = {
        /**
         * A callback to get a reference to the `<table>` element.
         */
        _elemRef: PropTypes.func,
        /**
         * Using the Stick to top of viewport component this determines when table header cells are fixed to the top of the viewport.
         */
        _isFixedToViewport: PropTypes.bool,
        /**
         * Child elements: only a [Table body](/table/body) and a [Table header](/table/header) component.
         */
        children: PropTypes.node.isRequired,
    };

    // Need to use Context so the Th component has access to the `_isFixedToViewport` prop as it's a deeply nested child
    static childContextTypes = {
        isFixedToViewport: PropTypes.bool,
    }

    getChildContext() {
        const {_isFixedToViewport} = this.props;

        return {
            isFixedToViewport: _isFixedToViewport,
        };
    }

    render() {
        const {
            _elemRef,
            _isFixedToViewport,
            children,
            className,
        } = this.props;
        const classList = classNames({
            'c-table': true,
            'is-fixed': _isFixedToViewport,
        }, className);

        return (
            <table
                className={classList}
                ref={_elemRef}
            >
                {children}
            </table>
        );
    }
}

export {Table};
