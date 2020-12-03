import React, {Component} from 'react';
import {Button} from '@cmds/button';
import {Progress} from '../src';

const ProgressInner = ({children}) => {
    return <div style={{margin: '50px auto', width: '50%'}}>{children}</div>;
};

const ProgressButton = ({children}) => {
    return <div className="c-progress-button">{children}</div>;
};

type State = {
    percent: number;
    curStep: number;
    totalStep: number;
};

type RenderProps = {
    percent: number;
    stepMax: number;
    stepNow: number;
    text: string;
    updateProgress: (progress: boolean) => void;
};

type RenderCallback = (args: RenderProps) => JSX.Element;

interface Props {
    children: RenderCallback;
}

class ProgressContainer extends React.PureComponent<Props, State> {
    constructor(props) {
        super(props);
        this.state = {
            percent: 50.1,
            curStep: 3,
            totalStep: 6,
        };
    }

    updateStep = (progress) => {
        if (progress) {
            if (this.state.curStep < this.state.totalStep) {
                this.setState((state) => ({curStep: state.curStep + 1}));
            }
        } else if (this.state.curStep > 0) {
            this.setState((state) => ({curStep: state.curStep - 1}));
        }
    };

    updateProgress = (progress) => {
        if (progress) {
            if (this.state.percent < 100) {
                this.setState((state) => ({percent: state.percent + 16.7}));
            }
        } else if (this.state.percent > 0.5) {
            this.setState((state) => ({percent: state.percent - 16.7}));
        }

        this.updateStep(progress);
    };

    render() {
        const {children: render} = this.props;

        const text = `You have completed ${this.state.curStep} of ${this.state.totalStep} actions`;

        return render({
            percent: this.state.percent,
            stepMax: this.state.totalStep,
            stepNow: this.state.curStep,
            text,
            updateProgress: this.updateProgress,
        });
    }
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <Progress
            actionSlot={
                exampleState.hasActionSlot && <Button id="cancel" appearance="link-secondary">Cancel</Button>
            }
            descriptionSlot={exampleState.hasDescriptionSlot && `You have completed 3 of 6 actions`}
            percentSlot={exampleState.hasPercentSlot && `3/6`}
            percent={50}
            {...{
                color: exampleState.color,
                appearance: exampleState.appearance,
            }}
        />
)
}


const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Line',
                id: 'line',
            },
            {
                name: 'Line top (appears top of page)',
                id: 'line-top',
            },
        ],
    },
    {
        name: 'Color',
        id: 'color',
        type: 'union',
        values: [
            {
                name: 'Green',
                id: 'green',
            },
            {
                name: 'Yellow',
                id: 'yellow',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Has description slot',
                id: 'hasDescriptionSlot',
            },
            {
                name: 'Has percent slot',
                id: 'hasPercentSlot',
            },
            {
                name: 'Has action slot',
                id: 'hasActionSlot',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        color: 'green',
        appearance: 'line',
        hasDescriptionSlot: true,
        hasPercentSlot: true,
        hasActionSlot: true,
    }
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    {
        name: 'Default',
        component: () => (
            <ProgressContainer>
                {({percent, stepMax, stepNow, text, updateProgress}) => (
                    <ProgressInner>
                        <Progress percent={percent} stepMax={stepMax} stepNow={stepNow}>
                            {text}
                        </Progress>
                        <ProgressButton>
                            <button onClick={() => updateProgress(false)}>-5</button>
                            <button onClick={() => updateProgress(true)}>+5</button>
                        </ProgressButton>
                    </ProgressInner>
                )}
            </ProgressContainer>
        ),
    },
    {
        name: 'All slots',
        component: () => (
            <ProgressContainer>
                {({percent, stepMax, stepNow, text, updateProgress}) => (
                    <ProgressInner>
                        <Progress
                            actionSlot={<Button appearance="link-secondary">Cancel</Button>}
                            descriptionSlot="Uploading FILENAME.csv / Uploading subscribers..."
                            percentSlot="25%"
                            percent={percent}
                            stepMax={stepMax}
                            stepNow={stepNow}
                        />
                        <ProgressButton>
                            <button onClick={() => updateProgress(false)}>-5</button>
                            <button onClick={() => updateProgress(true)}>+5</button>
                        </ProgressButton>
                    </ProgressInner>
                )}
            </ProgressContainer>
        ),
    },
    {
        name: 'Yellow color',
        component: () => <Progress percent={30} stepMax={10} stepNow={2} color="yellow" />,
    },
    {
        name: 'Line top',
        component: () => (
            <ProgressContainer>
                {({percent, stepMax, stepNow, text, updateProgress}) => (
                    <ProgressInner>
                        <Progress
                            actionSlot={<Button appearance="link-secondary">Cancel</Button>}
                            descriptionSlot="Uploading FILENAME.csv / Uploading subscribers..."
                            percentSlot="25%"
                            appearance="line-top"
                            percent={percent}
                            stepMax={stepMax}
                            stepNow={stepNow}
                        />
                        <ProgressButton>
                            <button onClick={() => updateProgress(false)}>-5</button>
                            <button onClick={() => updateProgress(true)}>+5</button>
                        </ProgressButton>
                    </ProgressInner>
                )}
            </ProgressContainer>
        ),
    },
    {
        name: 'Pulsing',
        component: () => (
            <ProgressContainer>
                {({percent, stepMax, stepNow, text, updateProgress}) => (
                    <ProgressInner>
                        <Progress percent={percent} stepMax={stepMax} stepNow={stepNow} color="green" isPulsing={true}>
                            {text}
                        </Progress>
                        <ProgressButton>
                            <button onClick={() => updateProgress(false)}>-5</button>
                            <button onClick={() => updateProgress(true)}>+5</button>
                        </ProgressButton>
                    </ProgressInner>
                )}
            </ProgressContainer>
        ),
    },
];

export {examples};
