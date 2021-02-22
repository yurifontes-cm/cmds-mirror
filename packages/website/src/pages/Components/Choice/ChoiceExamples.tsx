import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Choice} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';
import {CopyIcon} from '@cmds/icon';
import {Banner} from '@cmds/banner';
import classNames from 'classnames';
/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Radio',
                id: 'radio',
                disableRule: (exampleState: any) => {
                    return exampleState.appearance === 'list' || exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'Checkbox',
                id: 'checkbox',
            },
        ],
    },
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
                disableRule: (exampleState: any) => {
                    return exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'List',
                id: 'list',
                disableRule: (exampleState: any) => {
                    return exampleState.type === 'radio' || exampleState.isCheckboxVisible === true;
                },
                enableRule: (event: any, exampleState: any) => {
                    return {type: 'checkbox'};
                },
            },
            {
                name: 'Panel',
                id: 'panel',
                disableRule: (exampleState: any) => {
                    return exampleState.isCheckboxVisible === true;
                },
            },
            {
                name: 'Compact panel',
                id: 'compact-panel',
            },
            {
                name: 'Base panel',
                id: 'base-panel',
                disableRule: (exampleState: any) => {
                    return exampleState.isCheckboxVisible === true;
                },
            },
        ],
    },

    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Checkbox visible',
                id: 'isCheckboxVisible',
                disableRule: (exampleState: any) => {
                    return exampleState.type === 'radio' || exampleState.appearance !== 'compact-panel';
                },
            },
            {
                name: 'Horizontal',
                id: 'isHorizontal',
            },
            {
                name: 'Banner (select Pears)',
                id: 'hasBanner',
                disableRule: (exampleState: any) => {
                    return exampleState.appearance !== 'none';
                },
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

const ChoiceExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'none',
        type: 'checkbox',
        isCheckboxVisible: false,
        isHorizontal: false,
    });

    const [checkedItems, setCheckedItems] = useState([]);

    const [checkedRadio, setCheckedRadio] = useState('');

    const isChecked = (id: string) => {
        return exampleState.type === 'radio' ? checkedRadio === id : checkedItems.includes(id);
    };

    const toggleChecked = (id: string) => {
        if (exampleState.type === 'radio') {
            setCheckedRadio(id);
            return undefined;
        }

        const hasChecked = checkedItems.includes(id);

        return hasChecked
            ? setCheckedItems(checkedItems.filter((item) => item !== id))
            : setCheckedItems(checkedItems.concat(id));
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
        : {display: 'grid', gridGap: '8px', width: '350px'};

    const bannerLabelCode = exampleState.hasBanner
        ? `{
            <div>
                <p>Pears</p>
                {isChecked('2') ? (
                    <div role="alert">
                        <Spacing vertical="tiny">
                            <Banner
                                id="wat"
                                type="simple"
                                appearance="info"
                                heading="Pear salad"></Banner>
                        </Spacing>
                    </div>
                ) : null}
            </div>
        }`
        : `"Apples"`;

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={parentStyles}>
                                {exampleState.appearance === 'base-panel' ? (
                                    <React.Fragment>
                                        <div>
                                            <Choice
                                                {...{
                                                    type: exampleState.type,
                                                }}
                                                appearance="base-panel"
                                                checked={isChecked('1')}
                                                onChange={() => {
                                                    toggleChecked('1');
                                                }}
                                                name="campaign-creation"
                                                label={
                                                    <div
                                                        style={{
                                                            alignItems: 'center',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                        }}>
                                                        <Spacing between="small">
                                                            <CopyIcon size="base" />
                                                            <h2 className="cmds-typography-subtitle">
                                                                Reuse a past email
                                                            </h2>
                                                            <p className="cmds-font-size--small">
                                                                Perfect for saving time if this email is similar to a
                                                                previous one.
                                                            </p>
                                                        </Spacing>
                                                    </div>
                                                }
                                                id="example-choice-1"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    type: exampleState.type,
                                                }}
                                                checked={isChecked('2')}
                                                appearance="base-panel"
                                                onChange={() => {
                                                    toggleChecked('2');
                                                }}
                                                name="campaign-creation"
                                                label={
                                                    <div
                                                        style={{
                                                            alignItems: 'center',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                        }}>
                                                        <Spacing between="small">
                                                            <CopyIcon size="base" />
                                                            <h2 className="cmds-typography-subtitle">Use a template</h2>
                                                            <p className="cmds-font-size--small">
                                                                Browse your saved templates or get started with one of
                                                                our themes.
                                                            </p>
                                                        </Spacing>
                                                    </div>
                                                }
                                                id="example-choice-2"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    type: exampleState.type,
                                                }}
                                                checked={isChecked('3')}
                                                appearance="base-panel"
                                                onChange={() => {
                                                    toggleChecked('3');
                                                }}
                                                name="campaign-creation"
                                                label={
                                                    <div
                                                        style={{
                                                            alignItems: 'center',
                                                            display: 'flex',
                                                            flexDirection: 'column',
                                                        }}>
                                                        <Spacing between="small">
                                                            <CopyIcon size="base" />
                                                            <h2 className="cmds-typography-subtitle">
                                                                Plain text email
                                                            </h2>
                                                            <p className="cmds-font-size--small">
                                                                Keep things simple and personal with a text-only email.
                                                            </p>
                                                        </Spacing>
                                                    </div>
                                                }
                                                id="example-choice-3"
                                            />
                                        </div>
                                    </React.Fragment>
                                ) : (
                                    <React.Fragment>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                    isCheckboxVisible: exampleState.isCheckboxVisible,
                                                }}
                                                checked={isChecked('1')}
                                                onChange={() => {
                                                    toggleChecked('1');
                                                }}
                                                name="edibles"
                                                label="Apples"
                                                id="example-choice-1"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                    isCheckboxVisible: exampleState.isCheckboxVisible,
                                                }}
                                                checked={isChecked('2')}
                                                onChange={() => {
                                                    toggleChecked('2');
                                                }}
                                                name="edibles"
                                                label={
                                                    <div>
                                                        <p>Pears</p>
                                                        {isChecked('2') && exampleState.hasBanner ? (
                                                            <div role="alert">
                                                                <Spacing vertical="tiny">
                                                                    <Banner
                                                                        id="wat"
                                                                        type="simple"
                                                                        appearance="info"
                                                                        heading="Pear salad"></Banner>
                                                                </Spacing>
                                                            </div>
                                                        ) : null}
                                                    </div>
                                                }
                                                id="example-choice-2"
                                            />
                                        </div>
                                        <div>
                                            <Choice
                                                {...{
                                                    appearance: exampleState.appearance,
                                                    type: exampleState.type,
                                                    isCheckboxVisible: exampleState.isCheckboxVisible,
                                                }}
                                                checked={isChecked('3')}
                                                onChange={() => {
                                                    toggleChecked('3');
                                                }}
                                                name="edibles"
                                                label="Bananas"
                                                id="example-choice-3"
                                            />
                                        </div>
                                    </React.Fragment>
                                )}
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
                name="Choice"
                hiddenProps={['isHorizontal']}
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Choice} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';
import {CopyIcon} from '@cmds/icon';

const Example = () => {
    return (
        <div>
            <Choice
                name="choice-examples"
                id="example-choice"
                onChange={(event) => {
                    console.log('checked: ', event.currentTarget.checked);
                }}
                label=${
                    exampleState.appearance === 'base-panel'
                        ? `{
                    <div>
                        <Spacing between="small">
                            <CopyIcon size="base" />
                            <h2 className="cmds-typography-subtitle">Plain text email</h2>
                            <p className="cmds-font-size--small">
                                Keep things simple and personal with a text-only email.
                            </p>
                        </Spacing>
                    </div>
                }`
                        : `${bannerLabelCode}`
                }${
                    exampleState.isCheckboxVisible
                        ? `
                isCheckboxVisible={true}`
                        : ``
                }
                type="${exampleState.type}"
                appearance="${exampleState.appearance}"
            />
        </div>
    );
}

export {Example};`}
            />
        </div>
    );
};

export {ChoiceExamples};
