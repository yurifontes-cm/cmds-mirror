import React, {useState, useEffect, useMemo} from 'react';
import {HashRouter as Router, useParams, Route, useLocation} from 'react-router-dom';
import {generateQueryFromState, getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {AddIcon, CloseCircleIcon} from '@cmds/icon';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Spacing} from '@cmds/spacing';
import {Box} from '@cmds/box';
import './SubNavigationExamples.scss';
import {FILTER_KEYS} from './data';
import {SubNavigationExampleApp} from './SubNavigationExampleApp';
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
                name: 'Just items',
                id: 'items',
            },
            {
                name: 'Base grouping',
                id: 'base',
            },
            {
                name: 'Accordion grouping',
                id: 'accordion',
            },
        ],
    },
    {
        name: 'Stats',
        id: 'stats',
        type: 'union',
        values: [
            {
                name: 'No Stats',
                id: 'noStats',
            },
            {
                name: 'Stats',
                id: 'stats',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Responsive',
                id: 'responsive',
            },
            {
                name: 'Has custom subitems',
                id: 'hasCustomSubItems',
            },
        ],
    },
];

export const SubNavigationExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'items',
        stats: 'noStats',
        responsive: true,
        hasCustomSubItems: false,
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
            filterKeys: FILTER_KEYS,
        });
        // any time exampleState changes, change the url
    }, [exampleState]);

    const panelLayoutStyle = {
        display: 'grid',
        gridTemplateColumns: '1fr 250px',
    };

    const mappedOptions = {};

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={panelLayoutStyle}>
                    <ExampleRender
                        isResizable={true}
                        isFullWidth={true}
                        componentSlot={
                            <Router>
                                <SubNavigationExampleApp exampleState={exampleState} />
                            </Router>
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
                hiddenProps={['isDismissible']}
                name="SubNavigation"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={[]}
                mappedOptions={mappedOptions}
                overrideOutput={`your code output goes here`}
            />
        </div>
    );
};
