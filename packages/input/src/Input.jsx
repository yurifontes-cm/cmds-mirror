import {PureComponent} from 'react';
import PropTypes from 'prop-types';
import uuid from 'uuid';
import './Input.scss';

class Input extends PureComponent {
    static propTypes = {
        /**  Colors a button red to indicate a high risk action. */
        isDanger: PropTypes.bool,
    };

    render() {
        return <div />;
    }
}

export {Input};
