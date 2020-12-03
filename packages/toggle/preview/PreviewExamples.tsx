import React, {Component} from 'react';
import {Spacing} from '@cmds/spacing';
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

const toggleSlider = () => (
    <form>
        <Toggle
            appearance="slider"
            name="toggle-slider"
            id="toggle-slider"
            onChange={() => {
                console.log('woo');
            }}
            label="blob"
        />
    </form>
);

const toggleDisabled = () => (
    <React.Fragment>
        <Spacing outsideSize="large">
            <form>
                <Toggle
                    name="toggle-disabled"
                    id="toggle-disabled"
                    onChange={() => {
                        console.log('woo');
                    }}
                    label="Disabled off"
                    disabled={true}
                />
            </form>
        </Spacing>
        <form>
            <Toggle
                checked={true}
                name="toggle-disabled-on"
                id="toggle-disabled-on"
                onChange={() => {
                    console.log('woo');
                }}
                label="Disabled on"
                disabled={true}
            />
        </form>
    </React.Fragment>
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


const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Slider',
                id: 'slider',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'Attributes',
        type: 'options',
        values: [
            {
                name: 'Hide label',
                id: 'hideLabel',
            },
            {
                name: 'Disabled',
                id: 'isDisabled',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hideLabel: false,
        isDisabled: false,
        appearance: 'default',
    }
}


const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <Toggle
            {...{
                hideLabel: exampleState.hideLabel,
                disabled: exampleState.isDisabled,
                appearance: exampleState.appearance,
                ...exampleState,
            }}
            id="example-toggle"
            name="email-notifications"
            label="Email notifications for updates"
            onChange={(event) => {
                console.log('Toggle clicked', event.currentTarget.checked);
            }}
        />
    )
}


const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Toggle',
        component: toggle,
    },
    {
        name: 'Toggle slider appearance',
        component: toggleSlider,
    },
    {
        name: 'Toggle with delay',
        component: toggleDelay,
    },
    {
        name: 'Disabled toggle',
        component: toggleDisabled,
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
