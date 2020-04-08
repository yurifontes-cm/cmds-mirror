import React, {Component, useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';
import {Box} from '@cmds/box';
import {Lozenge} from '@cmds/lozenge';
import {Button} from '@cmds/button';
import {Toggle} from '@cmds/toggle';
import {Choice} from '@cmds/choice';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

import {Progress} from '@cmds/progress';
import {AddIcon, RemoveIcon} from '@cmds/icon';

enum ProgressAppearanceKeys {
    line = 'line',
    lineTop = 'line-top',
}

enum ProgressColorKeys {
    green = 'green',
    yellow = 'yellow',
}

enum ProgressAttributesKeys {
    hasText = 'hasText',
}

interface ComponentProps {
    [key: string]: any;
}

const ProgressExamplePreview = ({componentProps}: ComponentProps) => {
    const {
        appearance,
        color,
        percent,
        totalStep,
        currentStep,
        hasText,
    } = componentProps;

    const progressText = `You have completed ${currentStep} of ${totalStep} actions`;

    return (
        <React.Fragment>
            <Progress
                appearance={appearance}
                color={color}
                percent={percent}
                stepMax={totalStep}
                stepNow={currentStep}
            >
                {(hasText && appearance === ProgressAppearanceKeys.line) && progressText}
            </Progress>
            {appearance === ProgressAppearanceKeys.lineTop && (
                <div>(component should now be visible as a line at the top of the screen)</div>
            )}
        </React.Fragment>
    )
}

// class ProgressExamples extends Component<{}, ProgressExampleConfigState> {
//     constructor(props) {
//         super(props);

//         this.state = {
//             appearance: ProgressAppearanceKeys.line,
//             color: ProgressColorKeys.green,
//             hasText: true,
//             percent: 50.1,
//             currentStep: 3,
//             totalStep: 6,
//         }
//     }

//     updateStep = progress => {
//         const {currentStep, totalStep} = this.state;

//         if (progress) {
//             if (currentStep < totalStep) {
//                 this.setState(state => ({currentStep: state.currentStep + 1}));
//             }
//         } else if (currentStep > 0) {
//             this.setState(state => ({currentStep: state.currentStep - 1}));
//         }
//     };

//     updateProgress = progress => {
//         const {percent} = this.state;

//         if (progress) {
//             if (percent < 100) {
//                 this.setState(state => ({percent: state.percent + 16.7}));
//             }
//         } else if (percent > 0.5) {
//             this.setState(state => ({percent: state.percent - 16.7}));
//         }

//         this.updateStep(progress);
//     };

//     render() {
//         const {
//             appearance,
//             color,
//             hasText,
//             percent,
//             currentStep,
//             totalStep,
//         } = this.state;

//         const progressText = `You have completed ${currentStep} of ${totalStep} actions`;


interface ProgressStateProps {
    appearance: 'line' | 'line-top';
    color: 'green' | 'yellow';
    hasText: boolean;
    percent: number;
    currentStep: number;
    totalStep?: number;
    [stateKey: string]: boolean | string | number;
}

const ProgressExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const {appearance, color, hasText, percent, currentStep, totalStep} = stateProps as ProgressStateProps;

    // const updateStep = (progress) => {
    //     const {currentStep, totalStep} = stateProps as ProgressStateProps;

    //     if (progress) {
    //         if (currentStep < totalStep) {
    //             this.setState(state => ({currentStep: state.currentStep + 1}));
    //         }
    //     } else if (currentStep > 0) {
    //         this.setState(state => ({currentStep: state.currentStep - 1}));
    //         currentStep: currentStep - 1
    //     }
    // };

    // const updateProgress = (progress) => {
    //     const {percent} = stateProps as ProgressStateProps;
    //     console.log('hihih')

    //     if (progress) {
    //         if (percent < 100) {
    //             this.setState(state => ({percent: state.percent + 16.7}));
    //         }
    //     } else if (percent > 0.5) {
    //         this.setState(state => ({percent: state.percent - 16.7}));
    //         percent: percent - 16.7
    //     }

    //     this.updateStep(progress);
    // };

    const bridgingStateProps = {
        ...stateProps,
    };

    const codeSampleConfig = {
        componentName: `Progress`,
        children: ' ',
        defaultProperties: `percent={completedActions / totalActions * 100}
    stepMax={totalActions}
    stepNow={currentAction}`,
        implicitProperties: {
            hasText: false,
        },
        conditionalProperties: {
            hasText: {
                true: {
                    children: 'You have completed {completedActions} of {totalActions} actions',
                },
            },
        },
        properties: {
            appearance: {
                type: 'string',
                disabledBy: {
                    appearance: ['line']
                },
            },
            color: {
                type: 'string',
                disabledBy: {
                    color: ['green']
                }
            },
            hasText: {
                type: 'boolean',
                disabledBy: {
                    appearance: ['line-top'],
                    hasText: [true],
                }
            },
        },
    };

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <InteractiveExample
            onPropChange={(change) => onSetStateProps(change)}
            id="progress"
            defaultProps={{
                appearance: ProgressAppearanceKeys.line,
                color: ProgressColorKeys.green,
                hasText: true,
                currentStep: 3,
                totalStep: 6,
                percent: 50.1,
            }}
            attributesData={{
                Appearance: [
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: ProgressAppearanceKeys.line,
                        displayName: 'Line',
                    },
                    {
                        type: 'choice',
                        propName: 'appearance',
                        value: ProgressAppearanceKeys.lineTop,
                        displayName: 'Line top',
                    },
                ],
                Color: [
                    {
                        type: 'choice',
                        propName: 'color',
                        value: ProgressColorKeys.green,
                        displayName: 'Green',
                    },
                    {
                        type: 'choice',
                        propName: 'color',
                        value: ProgressColorKeys.yellow,
                        displayName: 'Yellow',
                    },
                ],
                Attributes: [
                    {
                        type: 'boolean',
                        propName: 'hasText',
                        value: true,
                        displayName: 'Has text',
                        disabledByProps: {
                            appearance: ['line-top']
                        }
                    },
                ],
            }}
            // controlsData={[
            //     {
            //         type: 'button',
            //         displayName: 'Decrement',
            //         onClick: (change) => {updateProgress(false)},
            //     },
            // ]}
            component={(componentProps) => <ProgressExamplePreview {...componentProps} />}
            code={codeSample}
        />
    )
}

export {ProgressExamples};
