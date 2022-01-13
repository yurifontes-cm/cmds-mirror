import React, {Component, useState} from 'react';
import {Button} from '@cmds/button';
import {Progress} from '../src';
import {staticExamples} from './StaticExamples';

const InteractiveExample = ({controlState: exampleState}) => {
    const {hasCustomTheme} = exampleState;

    const theme = hasCustomTheme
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

    const getDescription = `You have completed ${currentStep} of ${totalStep} actions`;

    const getPercentSlot = `${currentStep}/${totalStep}`;

    return (
        <React.Fragment>
            <Progress
                ariaLabel="Example progress"
                actionSlot={
                    exampleState.hasActionSlot && (
                        <Button id="cancel" appearance="link-secondary">
                            Cancel
                        </Button>
                    )
                }
                descriptionSlot={exampleState.hasDescriptionSlot && getDescription}
                percentSlot={exampleState.hasPercentSlot && getPercentSlot}
                percent={progPercent}
                theme={theme}
                stepMax={totalStep}
                stepNow={currentStep}
                {...{
                    color: exampleState.color,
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
        </React.Fragment>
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
            {
                name: 'Custom theme',
                id: 'hasCustomTheme',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        hasCustomTheme: false,
        color: 'green',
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
];

export {examples};
