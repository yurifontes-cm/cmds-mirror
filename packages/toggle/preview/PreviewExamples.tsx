import React, {Component} from 'react';
import {Toggle} from '../src/toggle';

const isChecked = true;

interface Props {
    children: RenderCallback;
}

type State = {
    isActive: boolean;
};

type RenderProps = {
    isActive: boolean;
    handleClick: (event: React.FormEvent<HTMLInputElement>) => void;
};

type RenderCallback = (args: RenderProps) => JSX.Element;

class StateContainer extends Component<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            isActive: false,
        };
    }

    toggleState = () => {
        console.log('toggle state fired');
        this.setState((currentState) => {
            const {isActive} = currentState;

            return {
                isActive: !isActive,
            };
        });
    };

    handleClick = (event: React.FormEvent<HTMLInputElement>) => {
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

const toggle = () => (
    <form>
        <Toggle
            name="toggles"
            id="toggle1"
            onChange={() => {
                console.log('woo');
            }}
            label="Journey"
        />
    </form>
);

const toggleDelay = () => (
    <form>
        <StateContainer>
            {({handleClick, isActive}) => (
                <Toggle
                    checked={isActive}
                    id="toggle2"
                    name="Journey"
                    label="Journey"
                    onChange={() => {}}
                    onClick={handleClick}
                />
            )}
        </StateContainer>
        This will fire five seconds after clicking
    </form>
);

const examples = [
    {
        name: 'Toggle',
        component: toggle,
    },
    {
        name: 'Toggle with delay',
        component: toggleDelay,
    },
    {
        name: 'Toggle in smaller box',
        component: () => (
            <div style={{maxWidth: '100px'}}>
            <Toggle
                name="toggles"
                id="toggle1"
                onChange={() => {
                    console.log('woo');
                }}
                label="Journey"
            />
            </div>

            ),
    },
    {
        name: 'Toggle with hidden label',
        component: () => (
            <div style={{maxWidth: '100px'}}>
            <Toggle
                hideLabel={true}
                name="toggle-hide-label"
                id="toggle-hide-label"
                onChange={() => {
                    console.log('woo');
                }}
                label="Hide me"
            />
            </div>

            ),
    },
];

export {examples};
