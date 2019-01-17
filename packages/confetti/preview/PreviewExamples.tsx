import React, {Component} from 'react';
import {Button} from '@cmds/button';
import {Confetti} from '../src';

type State = {
    isActive: boolean;
};

interface Props {
    children: RenderCallback;
}

type RenderProps = {
    isActive: boolean;
    toggleActive: () => void;
};

type RenderCallback = (args: RenderProps) => JSX.Element;


class ConfettiContainer extends React.PureComponent<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            isActive: false
        };
    }

    toggleActive = () => {
        this.setState((state, props) => ({isActive: !state.isActive}));
    };

    render() {
        const {children: render} = this.props;

        return render({
            isActive: this.state.isActive,
            toggleActive: this.toggleActive
        });
    }
}

const examples = [
    {
        name: 'Default',
        component: () => (
            <ConfettiContainer>
                {({isActive, toggleActive}) => (
                    <div>
                        <Button id="wat" onClick={toggleActive}>Trigger</Button>
                        {isActive && <Confetti delay={2000} />}
                    </div>
                )}
            </ConfettiContainer>
        )
    }
];

export {examples};
