import React, {Component, useState} from 'react';
import {InteractiveExample} from '../Content/InteractiveExample';
import {generateCodeSample} from './exampleHelpers';
import {Choice, ChoiceGroup} from '@cmds/choice';

interface ChoiceExamplePreviewWrapperProps {
    children: React.ReactNode;
}

interface ChoiceExamplePreviewWrapperState {
    checked: string;
}

class ChoiceExamplePreviewWrapper extends Component<ChoiceExamplePreviewWrapperProps, ChoiceExamplePreviewWrapperState> {
    constructor(props) {
        super(props);
        this.state = {
            checked: '2',
        };
    }

    onChange = (activeCheckboxes) => {
        for (const key in activeCheckboxes) {
            activeCheckboxes[key];
        }
    }

    toggleCheck = (key: string) => (event: React.FormEvent<HTMLInputElement>) => {
        this.setState(() => {
            return {
                checked: key
            };
        });
    };

    render() {
        const {children: render} = this.props;

        const {
            checked,
        } = this.state;

        return render({
            onChange: this.onChange,
            toggleCheck: this.toggleCheck,
            checked,
        });
    }
}

interface ComponentProps {
    [key: string]: any;
}

const ChoiceExamplePreview = ({componentProps}: ComponentProps) => {
    const {appearance, type, isCheckboxVisible} = componentProps;

    const [currentChoice, setChoice] = useState('');

    return (
        <ChoiceExamplePreviewWrapper>
            {({toggleCheck, checked}) => {

                const onChange = (value) => {
                    if (type === 'radio') {
                        return () => {setChoice(value)}
                    }
                    if (type === 'checkbox') {
                        return toggleCheck(value);
                    }
                }

                return (
                    <React.Fragment>
                        {type !== 'checkbox-group' ? (
                            <React.Fragment>
                                {(appearance === 'panel' || appearance === 'compact-panel') ? (
                                    <React.Fragment>
                                        <Choice
                                            id="1"
                                            checked={(type === 'radio') ? currentChoice === '1' : undefined}
                                            onChange={onChange('1')}
                                            heading={appearance === 'panel' && 'Christopher Wright'}
                                            label={(isCheckboxVisible || appearance === 'compact-panel') ? 'Cherries' : 'Avocado enthusiast'}
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="2"
                                            checked={(type === 'radio') ? currentChoice === '2' : undefined}
                                            onChange={onChange('2')}
                                            heading={appearance === 'panel' && 'Mitchell Busby'}
                                            label={(isCheckboxVisible || appearance === 'compact-panel') ? 'Raspberries' : 'He doesn’t even go here!'}
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="3"
                                            checked={(type === 'radio') ? currentChoice === '3' : undefined}
                                            onChange={onChange('3')}
                                            heading={appearance === 'panel' && 'David Bowie'}
                                            label={(isCheckboxVisible || appearance === 'compact-panel') ? 'Grapes' : 'Musician, deceased'}
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="4"
                                            checked={(type === 'radio') ? currentChoice === '4' : undefined}
                                            onChange={onChange('4')}
                                            heading={appearance === 'panel' && 'Carly Rae Jepsen'}
                                            label={(isCheckboxVisible || appearance === 'compact-panel') ? 'Pears' : 'Musician'}
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                    </React.Fragment>
                                ) : (
                                    <React.Fragment>
                                        <Choice
                                            id="1"
                                            checked={(type === 'radio') ? currentChoice === '1' : undefined}
                                            onChange={onChange('1')}
                                            label="Ur Life One Night"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="2"
                                            checked={(type === 'radio') ? currentChoice === '2' : undefined}
                                            onChange={onChange('2')}
                                            label="Can’t Keep Checking My Phone"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="3"
                                            checked={(type === 'radio') ? currentChoice === '3' : undefined}
                                            onChange={onChange('3')}
                                            label="Extreme Wealth and Casual Cruelty"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                        <Choice
                                            id="4"
                                            checked={(type === 'radio') ? currentChoice === '4' : undefined}
                                            onChange={onChange('4')}
                                            label="The World Is Crowded"
                                            name="choice-example"
                                            {...componentProps}
                                        />
                                    </React.Fragment>
                                )}
                            </React.Fragment>
                        ) : (
                            <ChoiceGroup
                                id="parent1"
                                label="Supposedly unique foods"
                                onChange={() => {
                                    onChange;
                                }}>
                                <Choice type="checkbox" id="child1" label="Potato" defaultChecked={true} />
                                <Choice type="checkbox" id="child2" label="Green eggs" defaultChecked={true} />
                                <Choice type="checkbox" id="child3" label="Ham" />
                                <Choice
                                    type="checkbox"
                                    id="child4"
                                    label="Proscuitto Chilli Eggs"
                                    defaultChecked={true}
                                />
                                <Choice type="checkbox" id="child5" label="Vegan Matcha Bowl" defaultChecked={true} />
                                <Choice type="checkbox" id="child6" label="Tonkotsu Ramen" />
                                <Choice
                                    type="checkbox"
                                    id="child7"
                                    label="Passionfruit and Mango Smoothie"
                                    defaultChecked={true}
                                />
                                <Choice type="checkbox" id="child8" label="Spaghetti carbonara" />
                                <Choice type="checkbox" id="child9" label="Supreme pizza" defaultChecked={true} />
                                <Choice type="checkbox" id="child10" label="Nasi goreng" defaultChecked={true} />
                            </ChoiceGroup>
                        )}
                    </React.Fragment>
                );
            }}
        </ChoiceExamplePreviewWrapper>
    );
}

const ChoiceExamples = () => {
    const [stateProps, onSetStateProps] = useState({});

    const bridgingStateProps = {
        ...stateProps,
    }

    const codeSampleConfig = {
        componentName: `Choice`,
        wrapper: `// Guidelines:
// * Give each Choice a unique id.
// * Use the same \`name\` for each group of Choices.
// * Use the <form> element to wrap Choices.

// useState for radio type:
// const [currentChoice, setChoice] = useState('');

// Create wrapper for checkbox type:
// <StateWrapper>
//     {({handleCheckboxChange, checked}) => {
//         [...]
//     })}
// </StateWrapper>

// ChoiceGroup for wrapping indeterminate checkbox group:
// <ChoiceGroup
//     id="unique-id"
//     label="Supposedly unique foods"
//     onChange={this.onChange}
// >
//     [...]
// </ChoiceGroup>`,
        defaultProperties: `id="choice-1"
            name="choice-group"
            // checked={currentChoice === 'choice-1'} // radio
            // onChange={() => {setChoice('choice-1')} // radio
            // onChange={handleCheckboxChange} // checkbox, and add state wrapper`,
        implicitProperties: {
            isCheckboxVisible: false,
        },
        conditionalProperties: {
            appearance: {
                none: {
                    label: 'Christopher Wright'
                },
                list: {
                    appearance: 'list',
                    label: 'Christopher Wright'
                },
                panel: {
                    appearance: 'panel',
                    heading: 'Christopher Wright',
                    label: 'Avocado enthusiast'
                },
                'compact-panel': {
                    appearance: 'compact-panel',
                    label: 'Raspberries',
                },
            },
            type: {
                checkbox: {
                    type: 'checkbox',
                },
                'checkbox-group': {
                    type: 'checkbox',
                },
            },
        },
        properties: {
            appearance: {
                type: 'string',
                disabledBy: {
                    appearance: ['none'],
                    type: ['checkbox-group'],
                },
            },
            type: {
                type: 'string',
                disabledBy: {
                    type: ['radio', 'checkbox-group']
                }
            },
            onChange: {
                type: 'function',
                disabledBy: {}
            },
            checked: {
                type: 'boolean',
                disabledBy: {}
            },
            isCheckboxVisible: {
                type: 'boolean',
                disabledBy: {
                    appearance: ['none', 'list', 'panel'],
                    type: ['radio', 'checkbox-group'],
                }
            }
        }
    }

    const codeSample = generateCodeSample(codeSampleConfig, bridgingStateProps);

    return (
        <InteractiveExample
            onPropChange={(change) => onSetStateProps(change)}
            id="choice"
            defaultProps={
                {
                    appearance: 'none',
                    type: 'radio',
                }
            }
            attributesData={
                {
                    'Appearance': [
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'none',
                            displayName: 'None',
                            disabledByProps: {
                                type: ['checkbox-group'],
                                isCheckboxVisible: [true],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'list',
                            displayName: 'List',
                            disabledByProps: {
                                type: ['radio', 'checkbox-group'],
                                isCheckboxVisible: [true],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'panel',
                            displayName: 'Panel',
                            disabledByProps: {
                                type: ['checkbox-group'],
                                isCheckboxVisible: [true],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'appearance',
                            value: 'compact-panel',
                            displayName: 'Compact panel',
                            disabledByProps: {
                                type: ['checkbox-group']
                            }
                        },
                    ],
                    'Type': [
                        {
                            type: 'choice',
                            propName: 'type',
                            value: 'radio',
                            displayName: 'Radio',
                            disabledByProps: {
                                appearance: ['list'],
                                isCheckboxVisible: [true],
                            }
                        },
                        {
                            type: 'choice',
                            propName: 'type',
                            value: 'checkbox',
                            displayName: 'Checkbox',
                        },
                        {
                            type: 'choice',
                            propName: 'type',
                            value: 'checkbox-group',
                            displayName: 'Checkbox group',
                            disabledByProps: {
                                appearance: ['list', 'panel', 'compact-panel'],
                            }
                        },
                    ],
                    'Attributes': [
                        {
                            type: 'boolean',
                            propName: 'isCheckboxVisible',
                            value: 'true',
                            displayName: 'Checkbox visible',
                            disabledByProps: {
                                appearance: ['none', 'list', 'panel'],
                                type: ['radio', 'checkbox-group']
                            }
                        },
                    ],
                }
            }
            component={(componentProps) => <ChoiceExamplePreview {...componentProps} />}
            code={codeSample}
        />
    );
}

export {ChoiceExamples};
