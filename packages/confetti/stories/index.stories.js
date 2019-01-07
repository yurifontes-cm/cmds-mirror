import React from 'react';

import { storiesOf } from '@storybook/react';
import { action } from '@storybook/addon-actions';
import { linkTo } from '@storybook/addon-links';

import { Button } from '../../button/src/index.js';
import { Confetti } from '../src/index.js';
import '@cm-utils/polyfills';
import '../../../storybook/common.scss';

class ConfettiContainer extends React.PureComponent {
    constructor() {
        super();
        this.state = {
            isActive: false
        };
    }

    toggleActive = () => {
        this.setState((state, props) => ({ isActive: !state.isActive }));
    };

    render() {
        const { children: render } = this.props;

        return render({
            isActive: this.state.isActive,
            toggleActive: this.toggleActive
        });
    }
}

storiesOf('Confetti', module).add('default', () => (
    <ConfettiContainer>
        {({ isActive, toggleActive }) => (
            <div>
                <Button onClick={toggleActive}>Trigger</Button>
                {isActive && <Confetti delay="2000" />}
            </div>
        )}
    </ConfettiContainer>
));
