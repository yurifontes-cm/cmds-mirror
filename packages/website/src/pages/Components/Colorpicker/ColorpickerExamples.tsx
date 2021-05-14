import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {ColorPicker} from '@cmds/colorpicker';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Label',
                id: 'label',
            },
            {
                name: 'Manual control',
                id: 'isManual',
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

const ColorpickerExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        label: true,
        isManual: false,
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

    const [isPickerActive, setPickerActive] = useState(true);

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div>
                                <ColorPicker
                                    label="Favorite color"
                                    hideLabel={!exampleState.label}
                                    defaultColor="#cc0000"
                                    id="example"
                                    onInputClick={() => {
                                        setPickerActive(true);
                                    }}
                                    onClose={() => {
                                        setPickerActive(false);
                                    }}
                                    isColorpickerControlledOpen={exampleState.isManual ? isPickerActive : undefined}
                                    onChange={(color) => {
                                        console.log('chosen color', color);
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
                name="Colorpicker"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                hiddenProps={['isManual']}
                overrideOutput={`
import React, {useState} from 'react';
import {ColorPicker} from '@cmds/colorpicker';

const Example = () => {

    const [color, setColor] = useState('#cc0000');
    ${
        exampleState.isManual
            ? `
    const [isPickerActive, setPickerActive] = useState(${isPickerActive});
`
            : ''
    }
    return (
        
        <ColorPicker ${
            exampleState.isManual
                ? `
            onInputClick={() => {
                setPickerActive(true);
            }}
            onClose={() => {
                setPickerActive(false);
            }}
            isColorpickerControlledOpen={isPickerActive}`
                : ``
        }
            id="example-colorpicker"
            defaultColor={color}
            onChange={(color) => {
                setColor(color);
            }}${
                exampleState.label
                    ? `
            label="Favorite color"`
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

export {ColorpickerExamples};
