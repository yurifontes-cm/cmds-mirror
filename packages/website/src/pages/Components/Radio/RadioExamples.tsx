import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Radio} from '@cmds/radio';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                name: '16',
                id: '16',
            },
            {
                name: '20',
                id: '20',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Horizontal',
                id: 'isHorizontal',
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

const RadioExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        size: '16',
        isHorizontal: false,
    });

    const [checkedRadio, setCheckedRadio] = useState('');

    const isChecked = (id: string) => {
        return checkedRadio === id;
    };

    const toggleChecked = (id: string) => {
        setCheckedRadio(id);
        return undefined;
    };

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

    const horizontalParentStyles = {
        width: '700px',
        display: 'grid',
        gridGap: '8px',
        gridTemplateColumns: '1fr 1fr 1fr',
    };

    const parentStyles = exampleState.isHorizontal
        ? horizontalParentStyles
        : {display: 'grid', gridGap: exampleState.hasBadge ? '16px' : '8px', width: '350px'};

    const {size} = exampleState;

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        minWidth={400}
                        componentSlot={
                            <React.Fragment>
                                    <div style={parentStyles}>
                                        <React.Fragment>
                                            <div>
                                                <Radio
                                                    size={size}
                                                    checked={isChecked('1')}
                                                    onChange={() => {
                                                        toggleChecked('1');
                                                    }}
                                                    name="campaign-monitor"
                                                    label="UI Services"
                                                    id="example-radio-1"
                                                />
                                            </div>
                                            <div>
                                                <Radio
                                                    size={size}
                                                    checked={isChecked('2')}
                                                    onChange={() => {
                                                        toggleChecked('2');
                                                    }}
                                                    name="campaign-monitor"
                                                    label={
                                                        <div>
                                                            <p>HTML/CSS Crew</p>
                                                        </div>
                                                    }
                                                    id="example-radio-2"
                                                />
                                            </div>
                                            <div>
                                                <Radio
                                                    size={size}
                                                    checked={isChecked('3')}
                                                    onChange={() => {
                                                        toggleChecked('3');
                                                    }}
                                                    name="campaign-monitor"
                                                    label="Team Content"
                                                    id="example-radio-3"
                                                />
                                            </div>
                                        </React.Fragment>
                                    </div>
                            </React.Fragment>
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
                name="Choice"
                hiddenProps={['isHorizontal']}
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                cssCode={undefined}
                overrideOutput={`
import React, {useState} from 'react';
import {Radio} from '@cmds/radio';
import {Spacing} from '@cmds/spacing';

const Example = () => {
    
    const [checkedRadio, setCheckedRadio] = useState('');

    return (
        <React.Fragment>
            <div>
                <Radio
                    checked={${`checkedRadio === '1'`}}${exampleState.size !== '16' ? `
                    size="${size}"` : ``}
                    name="radio-examples"
                    id="example-radio1"
                    onChange={(event) => {
                        setCheckedRadio('1');
                    }}
                    label="UI Services"
                />
            </div>
            <div>
                <Radio
                    checked={${`checkedRadio === '2'`}}${exampleState.size !== '16' ? `
                    size="${size}"` : ``}
                    name="radio-examples"
                    id="example-radio2"
                    onChange={(event) => {
                        setCheckedRadio('2');
                    }}
                    label="HTML/CSS Crew"
                />
            </div>
            <div>
                <Radio
                    checked={${`checkedRadio === '3'`}}${exampleState.size !== '16' ? `
                    size="${size}"` : ``}
                    name="radio-examples"
                    id="example-radio3"
                    onChange={(event) => {
                        ${`setCheckedRadio('3');`}
                    }}
                    label="Team Content"
                />
            </div>
        </React.Fragment>
    );
}

export {Example};`
                }
            />
        </div>
    );
};

export {RadioExamples};
