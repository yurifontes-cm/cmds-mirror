import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Progress} from '@cmds/progress';
import {Button} from '@cmds/button';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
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
        name: 'Animation style',
        id: 'animationStyle',
        type: 'union',
        hideGroup: (exampleState: any) => {
            return exampleState.isAnimated === false;
        },
        values: [
            {
                name: 'Pulsing',
                id: 'pulsing',
            },
            {
                name: 'Infinite',
                id: 'infinite',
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
            {
                name: 'Custom theme',
                id: 'hasCustomTheme',
            },
            {
                name: 'Animated',
                id: 'isAnimated',
            },
        ],
    },
];

/**
 * 2. Conditional rules used only for code generation, choose what options cause what overrides.
 */
const conditionalProperties: ConditionalProperty[] = [];

/**
 * 3. The attribues/options are a special case and add things inside the component tag, we render them as a string
 */
const mappedOptions: {[key: string]: (state: any) => void} = {};

const ProgressExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        color: 'green',
        type: 'steps',
        appearance: 'line',
        hasDescriptionSlot: true,
        hasPercentSlot: true,
        hasActionSlot: true,
        isAnimated: false,
        animationStyle: 'pulsing',
    });

    useEffect(() => {
        const queryProps = getPropsFromQueryString();
        const allowedProps = controls.reduce((acc, curr) => {
            if (curr.type === 'options') {
                const propsSet = curr.values.map((value) => {
                    return value.id;
                });

                return [...acc, ...propsSet];
            }

            const allowedProp = curr.id;

            return [...acc, allowedProp];
        }, []);

        const queryState = allowedProps.reduce((acc, curr) => {
            const propValue = queryProps[curr];
            if (propValue === undefined) {
                return {...acc};
            }

            return {
                ...acc,
                [curr]: propValue,
            };
        }, {});

        setExampleState({
            ...exampleState,
            ...queryState,
        });
    }, []);

    useEffect(() => {
        setQueryFromState({
            state: exampleState,
            filterKeys: ['errorMessage', 'label', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const {hasCustomTheme} = exampleState;

    const theme = hasCustomTheme
        ? {
              trackColor: 'peachpuff',
              backgroundColor: 'black',
              strokeWidth: '2px',
              borderRadius: '10px',
          }
        : undefined;

    const showDescription = {
        'loading': 'Importing subscribers to My Soft Machine',
        'steps': 'You have completed 3 of 6 actions',
    }

    const getDescriptionCode = {
        'loading': `"Importing subscribers to My Soft Machine"`,
        'steps': '{`You have completed ${completedActions} of ${totalActions} actions`}',
    }

    const getLabelCode = {
        'loading': 'Importing subscribers',
        'steps': 'Steps completed',
    }

    const getPercentSlot = {
        'loading': '50%',
        'steps': '3/6',
    }

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        componentSlot={
                            <div style={{width: '100%'}}>
                                <Progress
                                    isAnimated={exampleState.isAnimated}
                                    animationStyle={exampleState.isAnimated && exampleState.animationStyle}
                                    actionSlot={
                                        exampleState.hasActionSlot && (
                                            <Button id="link-cancel" appearance="link-secondary">
                                                Cancel
                                            </Button>
                                        )
                                    }
                                    descriptionSlot={exampleState.hasDescriptionSlot && showDescription[exampleState.type]}
                                    percentSlot={exampleState.hasPercentSlot && getPercentSlot[exampleState.type]}
                                    percent={50}
                                    {...{
                                        color: exampleState.color,
                                        type: exampleState.type,
                                        appearance: exampleState.appearance,
                                        theme,
                                    }}
                            />
                            </div>
                        }
                    />
                    <ExampleControls
                        exampleState={exampleState}
                        controls={controls}
                        onChangeExampleState={(newState) => {
                            setExampleState(newState);
                        }}
                    />
                </div>
            </div>
            <ExampleCode
                hiddenProps={['hasDescriptionSlot']}
                name="Progress"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Progress} from '@cmds/progress';
import {Button} from '@cmds/button';

const Example = () => {${exampleState.type === 'steps' ? `

    const completedActions = 3;
    const totalActions = 6;` : ''}${
        exampleState.hasCustomTheme
            ? `
    const theme = ${JSON.stringify(theme, null, '\t')};`
            : ``
    }

    return (
        <Progress
            ariaLabel="${getLabelCode[exampleState.type]}"${exampleState.hasCustomTheme
                ? `
            theme={theme}`
                : ``
        }${exampleState.appearance
                ? `
            appearance="${exampleState.appearance}"`
                : ``
        }${exampleState.isAnimated ? `
            isAnimated={${exampleState.isAnimated}}
            animationStyle="${exampleState.animationStyle}"` : ``}${exampleState.color
                ? `
            color="${exampleState.color}"`
                : ``
        }${exampleState.type
                ? `
            type="${exampleState.type}"`
                : ``
        }${
                    exampleState.hasPercentSlot
                        ? `
            percentSlot="${getPercentSlot[exampleState.type]}"`
                        : ``
                }
            percent={50} // display of the bar
            stepMax={100}${
                exampleState.hasDescriptionSlot
                    ? `
            ${
                exampleState.hasDescriptionSlot
                    ? `descriptionSlot=${getDescriptionCode[exampleState.type]}`
                    : ``
            }`
                    : ''
            }${
                    exampleState.hasActionSlot
                        ? `
            actionSlot={<Button appearance="link-secondary">Cancel</Button>}`
                        : ``
                }
        />
    );
}

export {Example};`}
            />
        </div>
    );
};

export {ProgressExamples};
