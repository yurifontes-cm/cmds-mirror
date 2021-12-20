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
                name: 'Description',
                id: 'hasDescription',
            },
            {
                name: 'Indicator',
                id: 'hasIndicator',
            },
            {
                name: 'Title with tooltip',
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
            filterKeys: ['errorMessage', 'title', 'placeholderText', 'description', 'placeholder'],
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const variantProps: {[key: string]: any} = {
        percentage: {
            id: 'percentage-value',
            title: 'Delivery rate',
            value: Number(34.312.toFixed(1)) + `%`,
            valueCode: `{getStatisticValue(num)}`,
            valueVars: `const num = 34.312;
    const getStatisticValue = (value) => Number(value.toFixed(1)) + \`%\`;`
        },
        zero: {
            title: 'Subscriber rate',
            id: 'zero-value',
            value: '0%',
            valueCode: `"0%"`,
        },
        empty: {
            title: 'Delivery rate',
            id: 'empty-value',
            value: undefined,
            isEmpty: true,
        },
        'whole-number': {
            id: 'whole-number-value',
            title: 'Emails sent',
            value: Number(354855).toLocaleString(),
            valueCode: `{getStatisticValue(354855)}`,
            valueVars: `const num = 354855;
    const getStatisticValue = (value) => Number(value).toLocaleString();`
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
                                    indicatorColor={exampleState.hasIndicator ? '#ffd06b' : undefined}
                                    connectRight={
                                        exampleState.connectRight === 'status-badge' && (
                                            <StatusBadge
                                                id="example-statistic-status-badge"
                                                data={{value: 12, status: 'positive', result: 'growth'}}
                                            />
                                        )
                                    }
                                    title={
                                        exampleState.hasTooltip === true ? (
                                            <Tooltip
                                                id="example-statistic-tip"
                                                tooltipTriggerSlot={
                                                    <span style={{borderBottom: '1px dashed'}}>{`${
                                                        variantProps[exampleState.variants].title
                                                    }`}</span>
                                                }
                                                tooltipSlot="Description for title"
                                                position="top-center"
                                                width="auto"
                                            />
                                        ) : (
                                            `${variantProps[exampleState.variants].title}`
                                        )
                                    }
                                    description={exampleState.hasDescription === true && '489 emails'}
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
                hiddenProps={['variants', 'connectRight', 'hasDescription', 'hasTooltip']}
                name="Statistic"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React from 'react';
import {Statistic} from '@cmds/statistic'; ${exampleState.connectRight === 'status-badge'
    ? `
import {StatusBadge} from '@cmds/status-badge';`
    :
'' } ${exampleState.hasTooltip === true
    ? `
import {Tooltip} from '@cmds/tooltip';`
    :
''}

const Example = () => {${exampleState.variants === 'percentage' || exampleState.variants === 'whole-number' ? `

    ${variantProps[exampleState.variants].valueVars}
` : ''}
    return (
        <Statistic
            id="example-statistic" ${exampleState.hasIndicator
                    ? `
            indicatorColor="#ffd06b"`
                    : ''
            } ${
                variantProps[exampleState.variants].value !== undefined
                    ? `
            value=${variantProps[exampleState.variants].valueCode}`
                    : ''
            } ${
                    variantProps[exampleState.variants].isEmpty
                        ? `
            isEmpty={true}`
                        : ''
                } ${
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
                    exampleState.hasDescription === true
                        ? `
            description="489 emails"`
                        : ''
                } ${
                    exampleState.hasTooltip === true
                        ? `
            title={
                <Tooltip
                    id="example-statistic-tip"
                    tooltipTriggerSlot={
                        <span className="c-example-statistic-tooltip-trigger">${
                            variantProps[exampleState.variants].title
                        }</span>
                    }
                    tooltipSlot="Description for title"
                    position="top-center"
                    width="auto"
                />
            }`
                        : `
            title="${variantProps[exampleState.variants].title}"`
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
