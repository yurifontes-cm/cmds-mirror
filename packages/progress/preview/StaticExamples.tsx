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

const staticExamples = [
    {
        name: 'Default',
        component: () => (
            <ProgressContainer>
                {({percent, stepMax, stepNow, text, updateProgress}) => (
                    <ProgressInner>
                        <Progress
                            speed="fast"
                            descriptionSlot={text}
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
                        <Progress
                            descriptionSlot={text}
                            percent={percent}
                            stepMax={stepMax}
                            stepNow={stepNow}
                            color="green"
                            isPulsing={true}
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
];

export {staticExamples};
