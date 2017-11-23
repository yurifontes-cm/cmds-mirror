import React from 'react';
import PropTypes from 'prop-types';
import './{{Name}}.scss';

class {{Name}} extends React.PureComponent {
    static propTypes = {

    };
    render() {
        const {children} = this.props;
        return <div>{children}</div>;
    }
};

export { {{Name}} };
