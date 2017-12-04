import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import '../DatePicker.scss';

class RangeDatePicker extends PureComponent {
    static propTypes = {
        /** Some prop you should define and write about for documentation */
        someProp: PropTypes.string,
    };

    static defaultProps = {
        someProp: 'yep',
    }

    render() {

        return (
            <div>Wat</div>
        );
    }
}

export {RangeDatePicker};
