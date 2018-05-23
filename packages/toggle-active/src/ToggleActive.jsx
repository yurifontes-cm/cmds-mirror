import {PureComponent} from 'react';
import PropTypes from 'prop-types';

class ToggleActive extends PureComponent {
    static propTypes = {
        /** Takes a child component to provide state
         * and the function to.
         */
        children: PropTypes.func,
    };

    constructor() {
        super();
        this.state = {
            activeKey: {
                default: true,
            },
        };
    }

    toggleActive = (activeKey = 'default', defaultActive = false) => () => {
        this.setState(currentState => {

            const isCurrentActive = currentState.activeKey[activeKey];

            return {
                activeKey: {
                    [activeKey]: defaultActive && isCurrentActive ? true : !isCurrentActive,
                },
            };
        });
    };

    render() {
        const {children: render} = this.props;
        const {activeKey} = this.state;

        return render({
            activeKey,
            toggleActive: this.toggleActive,
        });
    }
}

export {ToggleActive};
