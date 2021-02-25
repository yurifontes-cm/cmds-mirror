import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {Statistic} from '@cmds/statistic';
import {StatusBadge} from '@cmds/status-badge';
import {Tooltip} from '@cmds/tooltip';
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
        name: 'Variants',
        id: 'variants',
        type: 'union',
        values: [
            {
                name: 'Zero percent',
                id: 'zero',
            },
            {
                name: 'Empty',
                id: 'empty',
            },
            {
                name: 'Percentage value',
                id: 'percentage',
            },
            {
                name: 'Whole number',
                id: 'whole-number',
                disableRule: (exampleState: any) => {
                    return exampleState.hasSuppText === true;
                },
            },
        ],
    },
    {
        name: 'Connect right',
        id: 'connectRight',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'Status badge',
                id: 'status-badge',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Supplementary text',
                id: 'hasSuppText',
                disableRule: (exampleState: any) => {
                    return exampleState.variants === 'whole-number';
                },
            },
            {
                name: 'Label with tooltip',
                id: 'hasTooltip',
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

const StatisticExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        connectRight: 'none',
        variants: 'percentage',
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

    const variantProps: {[key: string]: any} = {
        percentage: {
            id: 'percentage-value',
            label: 'Delivery rate',
            value: 34.312,
        },
        zero: {
            label: 'Subscriber rate',
            id: 'zero-value',
            value: 0,
        },
        empty: {
            label: 'Delivery rate',
            id: 'empty-value',
            value: undefined,
            isEmpty: true,
        },
        'whole-number': {
            id: 'whole-number-value',
            label: 'Emails sent',
            isValuePercentage: false,
            value: 354855.9999,
        },
    };

    const statisticProps = variantProps[exampleState.variants];

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div className="cmds-g-layout-grouping">
                                <Statistic
                                    id="example-statistic"
                                    {...statisticProps}
                                    connectRight={
                                        exampleState.connectRight === 'status-badge' && (
                                            <StatusBadge
                                                id="example-statistic-status-badge"
                                                data={{value: 12, status: 'positive', result: 'growth'}}
                                            />
                                        )
                                    }
                                    label={
                                        exampleState.hasTooltip === true ? (
                                            <Tooltip
                                                id="example-statistic-tip"
                                                tooltipTriggerSlot={
                                                    <span style={{borderBottom: '1px dashed'}}>{`${
                                                        variantProps[exampleState.variants].label
                                                    }`}</span>
                                                }
                                                tooltipSlot="Description for label"
                                                position="top-center"
                                            />
                                        ) : (
                                            `${variantProps[exampleState.variants].label}`
                                        )
                                    }
                                    supplementaryText={exampleState.hasSuppText === true && '489 emails'}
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
                hiddenProps={['variants', 'connectRight', 'hasSuppText', 'hasTooltip']}
                name="Statistic"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Statistic} from '@cmds/statistic';
import {StatusBadge} from '@cmds/status-badge';
import {Tooltip} from '@cmds/tooltip';

const Example = () => {
    return (
        <Statistic
            id="example-statistic" ${
                variantProps[exampleState.variants].value !== undefined
                    ? `
            value={${variantProps[exampleState.variants].value}}`
                    : ''
            } ${
                    variantProps[exampleState.variants].isEmpty
                        ? `
            isEmpty={true}`
                        : ''
                } ${
                    variantProps[exampleState.variants].isValuePercentage === false
                        ? `
            isValuePercentage={false}`
                        : ''
                }${
                    exampleState.connectRight === 'status-badge'
                        ? `
            connectRight={
                <StatusBadge
                    id="example-statistic-status-badge"
                    data={{value: 12, status: 'positive', result: 'growth'}}
                />
            }`
                        : ''
                }${
                    exampleState.hasSuppText === true
                        ? `
            supplementaryText="489 emails"`
                        : ''
                } ${
                    exampleState.hasTooltip === true
                        ? `
            label={
                <Tooltip
                    id="example-statistic-tip"
                    tooltipTriggerSlot={
                        <span className="c-example-statistic-tooltip-trigger">${
                            variantProps[exampleState.variants].label
                        }</span>
                    }
                    tooltipSlot="Description for label"
                    position="top-center"
                />
            }`
                        : `
            label="${variantProps[exampleState.variants].label}"`
                }
        />
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {StatisticExamples};
