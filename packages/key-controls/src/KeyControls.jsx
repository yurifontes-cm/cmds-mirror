import React, {PureComponent} from 'react';
import PropTypes from 'prop-types';

class KeyControls extends PureComponent {
    static propTypes = {
        /** Accepts a keymap of functions, such as {esc: myFunction} */
        keyMap: PropTypes.object,
    };

    componentDidMount() {
        document.addEventListener('keydown', this.onHandleKeys);
    }

    componentWillUnmount() {
        document.removeEventListener('keydown', this.onHandleKeys);
    }

    onHandleKeys = event => {
        const {key} = event;

        const {keyMap} = this.props;

        const lowerCaseKey = key.toLowerCase();

        return keyMap[lowerCaseKey] ? keyMap[lowerCaseKey](event) : undefined;
    };

    render() {
        const {children} = this.props;

        return React.Children.only(children);
    }
}

export {KeyControls};
