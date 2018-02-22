import {PureComponent} from 'react';
import PropTypes from 'prop-types';

class ToggleActive extends PureComponent {
    static propTypes = {
        /** Takes a child component to provide state
         * and the function to.
         */
        children: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.node), PropTypes.node]),
    };

    constructor() {
        super();
        this.state = {
            isActive: false,
        };
    }

    toggleActive = () => {
        this.setState(currentState => ({
            isActive: !currentState.isActive,
        }));
    };

    render() {
        const {children: render} = this.props;
        const {isActive} = this.state;

        return render({
            isActive,
            toggleActive: this.toggleActive,
        });
    }
}

export {ToggleActive};
