import React, {Component, useState} from 'react';
import classNames from 'classnames';
import {Button} from '@cmds/button';
import {Progress} from '../src';

const InteractiveExample = ({controlState: exampleState}) => {
    const {theme} = exampleState;

    const customTheme = theme === 'custom'
        ? {
              trackColor: 'peachpuff',
              backgroundColor: 'black',
              strokeWidth: '2px',
              borderRadius: '10px',
          }
        : undefined;

    const [progPercent, setProgPercent] = useState(50.1);
    const [currentStep, setCurrentStep] = useState(3);

    const totalStep = 6;

    const updateStep = (progress) => {
        if (progress) {
            if (currentStep < totalStep) {
                setCurrentStep(currentStep + 1);
            }
        } else if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const updateProgress = (progress) => {
        if (progress) {
            if (progPercent < 100) {
                setProgPercent(progPercent + 16.7)
            }
        } else if (progPercent > 0.5) {
            setProgPercent(progPercent - 16.7);
        }

        updateStep(progress);
    };

    const getPercentageProgress = (currentStep / totalStep * 100).toFixed() + '%';

    const getDescription = {
        'loading': 'Importing subscribers to My Soft Machine',
        'steps': `You have completed ${currentStep} of ${totalStep} actions`,
    }

    const getLabel = {
        'loading': 'Importing subscribers',
        'steps': 'Steps completed',
    }

    const getPercentSlot = {
        'loading': getPercentageProgress,
        'steps': `${currentStep}/${totalStep}`,
    }

    return (
        <div
            className={classNames({
            'c-preview-progress-dark-theme': exampleState.theme === 'dark',
        })}>
            <Progress
                ariaLabel={getLabel[exampleState.type]}
                actionSlot={
                    exampleState.hasActionSlot && (
                        <Button id="cancel" appearance="link-secondary">
                            Cancel
                        </Button>
                    )
                }
                descriptionSlot={exampleState.hasDescriptionSlot && getDescription[exampleState.type]}
                percentSlot={exampleState.hasPercentSlot && getPercentSlot[exampleState.type]}
                percent={progPercent}
                theme={theme}
                stepMax={totalStep}
                stepNow={currentStep}
                {...{
                    color: exampleState.color,
                    type: exampleState.type,
                    appearance: exampleState.appearance,
                    speed: exampleState.speed,
                    isPulsing: exampleState.isPulsing,
                }}
            />
            <div>
                <div className="c-progress-button">
                    <button onClick={() => updateProgress(false)}>-</button>
                    <button onClick={() => updateProgress(true)}>+</button>
                </div>
            </div>
        </div>
    );
};


const InteractiveExamplePulseComparison = ({controlState: exampleState}) => {
    const {theme} = exampleState;

    const customTheme = theme === 'custom'
        ? {
              trackColor: 'peachpuff',
              backgroundColor: 'black',
              strokeWidth: '2px',
              borderRadius: '10px',
          }
        : undefined;

    const [progPercent, setProgPercent] = useState(50.1);
    const [currentStep, setCurrentStep] = useState(3);

    const totalStep = 6;

    const updateStep = (progress) => {
        if (progress) {
            if (currentStep < totalStep) {
                setCurrentStep(currentStep + 1);
            }
        } else if (currentStep > 0) {
            setCurrentStep(currentStep - 1);
        }
    };

    const updateProgress = (progress) => {
        if (progress) {
            if (progPercent < 100) {
                setProgPercent(progPercent + 16.7)
            }
        } else if (progPercent > 0.5) {
            setProgPercent(progPercent - 16.7);
        }

        updateStep(progress);
    };

    const getPercentageProgress = (currentStep / totalStep * 100).toFixed() + '%';

    const getDescription = {
        'loading': 'Importing subscribers to My Soft Machine',
        'steps': `You have completed ${currentStep} of ${totalStep} actions`,
    }

    const getLabel = {
        'loading': 'Importing subscribers',
        'steps': 'Steps completed',
    }

    const getPercentSlot = {
        'loading': getPercentageProgress,
        'steps': `${currentStep}/${totalStep}`,
    }

    return (
        <div
            style={{display: 'grid', gridTemplateColumns: '1fr', gridGap: '1rem', width: '100%'}} className={classNames({
            'c-preview-progress-dark-theme': exampleState.theme === 'dark',
        })}>
            <Progress
                ariaLabel={getLabel[exampleState.type]}
                actionSlot={
                    exampleState.hasActionSlot && (
                        <Button id="cancel" appearance="link-secondary">
                            Cancel
                        </Button>
                    )
                }
                descriptionSlot="Pulsing"
                percentSlot={exampleState.hasPercentSlot && getPercentSlot[exampleState.type]}
                percent={progPercent}
                theme={theme}
                stepMax={totalStep}
                stepNow={currentStep}
                {...{
                    color: exampleState.color,
                    type: exampleState.type,
                    appearance: exampleState.appearance,
                    speed: exampleState.speed,
                }}
                isPulsing={true}
            />
            <Progress
                ariaLabel={getLabel[exampleState.type]}
                actionSlot={
                    exampleState.hasActionSlot && (
                        <Button id="cancel" appearance="link-secondary">
                            Cancel
                        </Button>
                    )
                }
                descriptionSlot="Pumping"
                percentSlot={exampleState.hasPercentSlot && getPercentSlot[exampleState.type]}
                percent={progPercent}

                theme={theme}
                stepMax={totalStep}
                stepNow={currentStep}
                {...{
                    color: exampleState.color,
                    type: exampleState.type,
                    appearance: exampleState.appearance,
                    speed: exampleState.speed,
                }}
                isPumping={true}
            />
            <div>
                <div className="c-progress-button">
                    <button onClick={() => updateProgress(false)}>-</button>
                    <button onClick={() => updateProgress(true)}>+</button>
                </div>
            </div>
        </div>

    );
};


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
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Loading',
                id: 'loading',
            },
            {
                name: 'Steps',
                id: 'steps',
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
        name: 'Speed',
        id: 'speed',
        type: 'union',
        values: [
            {
                name: 'Slow',
                id: 'slow',
            },
            {
                name: 'Base',
                id: 'base',
            },
            {
                name: 'Fast',
                id: 'fast',
            },
            {
                name: 'Instant',
                id: 'instant',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Description',
                id: 'hasDescriptionSlot',
            },
            {
                name: 'Percent slot',
                id: 'hasPercentSlot',
            },
            {
                name: 'Action slot',
                id: 'hasActionSlot',
            },
            {
                name: 'Pulsing animation',
                id: 'isPulsing',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Custom',
                id: 'custom',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        theme: 'theme-none',
        color: 'green',
        type: 'steps',
        speed: 'base',
        appearance: 'line',
        hasDescriptionSlot: true,
        hasPercentSlot: true,
        hasActionSlot: true,
        isPulsing: false,
    },
};

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    {
        name: 'Pulsing comparison',
        category: 'Interactive',
        component: InteractiveExamplePulseComparison,
        controlSetup,
    },
];

export {examples};
