import React, {Component} from 'react';

import {storiesOf} from '@storybook/react';
import {action} from '@storybook/addon-actions';
import {linkTo} from '@storybook/addon-links';

import {Toggle} from '../src/index.js';
import 'cm-polyfill';
import './stories.scss';
import '../../../storybook/common.scss';

const logFn = () => {
    console.log('weee');
};

const isChecked = true;

class StateContainer extends Component {
    constructor() {
        super();
        this.state = {
            isActive: false,
        };
    }

    toggleState = () => {
        console.log('toggle state fired');
        this.setState(currentState => {
            const {isActive} = currentState;

            return {
                isActive: !isActive,
            };
        });
    }

    handleClick = event => {
        event.preventDefault();
        setTimeout(this.toggleState, 5000);
    };

    render() {
        const {children: render} = this.props;
        const {isActive} = this.state;

        return render({
            isActive,
            handleClick: this.handleClick,
        });
    }
}

storiesOf('Toggle', module).add('default', () => (
    <form>
        <Toggle inputName="journey-switch"
            onChange={logFn}
            title="Journey" />
    </form>
));

storiesOf('Toggle', module).add('onClick', () => (
    <form>
        <StateContainer>
            {({handleClick, isActive}) => (<Toggle checked={isActive}
                inputName="journey-switch"
                onClick={handleClick}
                title="Journey" />)}
        </StateContainer>
        This will fire five seconds after clicking
    </form>
));
