import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Checkbox} from '@cmds/checkbox';
import {Spacing} from '@cmds/spacing';
import {Banner} from '@cmds/banner';
import {Input} from '@cmds/input';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Examples',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Checkbox',
                id: 'choice',
            },
            {
                name: 'Compositions',
                id: 'compositions',
            },
        ],
    },
    {
        name: 'Composition',
        type: 'union',
        id: 'compositionType',
        viewCategories: ['compositions'],
        values: [
            {
                name: 'Nested',
                id: 'nested',
            },
        ],
    },

    {
        name: 'Attributes',
        viewCategories: ['choice', 'appearance'],
        viewSubCategories: ['none', 'panel', 'compact-panel', 'base-panel'],
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Horizontal',
                id: 'isHorizontal',
                hideOption: (exampleState: any) => {
                    return exampleState.hasBanner === true;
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

const CheckboxNested = () => {
    const [topCategory, setTopCategory] = useState('1');

    const [inputText, setInputText] = useState('Lunchtime ramen');

    return (
        <div
            style={{
                display: 'grid',
                gridGap: '0.25rem',
            }}>
            <div>
                <Checkbox
                    checked={topCategory === '1'}
                    name="top-category"
                    id="example-choice1"
                    onChange={(event) => {
                        setTopCategory('1');
                    }}
                    label="Campaigns tagged as"
                />

                {topCategory === '1' ? (
                    <div style={{display: 'grid', paddingLeft: '1.5rem', paddingBottom: '1rem'}}>
                        <Input
                            label="Some label"
                            hideLabel={true}
                            id="topCategoryDetail"
                            onChange={(e) => {
                                setInputText(e.currentTarget.value);
                            }}
                            value={inputText}
                        />
                    </div>
                ) : null}
            </div>
            <div>
                <Checkbox
                    checked={topCategory === '2'}
                    name="top-category"
                    id="example-choice2"
                    onChange={(event) => {
                        setTopCategory('2');
                    }}
                    label="All untagged campaigns"
                />
            </div>
        </div>
    );
};

const NestedChoiceCSS = `.l-nested-choice-example {
    display: grid;
    grid-gap: 0.25rem;
}

.l-indented-input {
    padding-bottom: 1rem;
    padding-left: 1.5rem;
}
`;

const NestedChoiceCode = `import React, {useState} from 'react';
import {Choice} from '@cmds/choice';
import {Input} from '@cmds/input';

const Example = () => {

    const [topCategory, setTopCategory] = useState('1');

    const [inputText, setInputText] = useState('Lunchtime ramen');

    return (
        <div className="l-nested-choice-example>
            <div>
                <Checkbox
                    checked={topCategory === '1'}
                    name="top-category"
                    id="example-choice1"
                    onChange={(event) => {
                        setTopCategory('1');
                    }}
                    label="Campaigns tagged as"
                    type="radio"
                    appearance="none"
                />

                {topCategory === '1'
                ? <div className="l-indented-input">
                    <Input
                        label="Some label" hideLabel={true} id="topCategoryDetail" onChange={(e) => {
                        setInputText(e.currentTarget.value);
                    }} value={inputText} />
                </div> : null}
            </div>
            <div>
                <Checkbox
                    checked={topCategory === '2'}
                    name="top-category"
                    id="example-choice2"
                    onChange={(event) => {
                        setTopCategory('2');
                    }}
                    label="All untagged campaigns"
                    type="radio"
                    appearance="none"
                />
            </div>
        </div>
    );
}

export {Example};
`;

const CheckboxExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'none',
        type: 'checkbox',
        isHorizontal: false,
        viewCategory: 'choice',
        compositionType: 'nested',
        hasBanner: false,
        hasBadge: false,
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
        : {display: 'grid', gridGap: exampleState.hasBadge ? '16px' : '8px', width: '350px'};

    const bannerLabelCode1 = exampleState.hasBanner
        ? `{
                    <div>
                        <p>UI Services</p>
                        {isChecked('2') ? (
                            <div role="alert">
                                <Spacing vertical="tiny">
                                    <Banner
                                        id="choice-banner"
                                        type="simple"
                                        appearance="info"
                                        heading="We will review your PR within 24 hours"></Banner>
                                </Spacing>
                            </div>
                        ) : null}
                    </div>
                }`
        : `${exampleState.appearance === 'panel' ? `"Established 2017"` : `"UI Services"`}`;

    const bannerLabelCode2 = exampleState.hasBanner
        ? `{
                    <div>
                        <p>HTML/CSS Crew</p>
                        {isChecked('2') ? (
                            <div role="alert">
                                <Spacing vertical="tiny">
                                    <Banner
                                        id="choice-banner"
                                        type="simple"
                                        appearance="info"
                                        heading="We will review your PR within 24 hours"></Banner>
                                </Spacing>
                            </div>
                        ) : null}
                    </div>
                }`
        : `${exampleState.appearance === 'panel' ? `"We’re not scary, we promise"` : `"HTML/CSS Crew"`}`;

    const bannerLabelCode3 = exampleState.hasBanner
        ? `{
                    <div>
                        <p>Team Content</p>
                        {isChecked('2') ? (
                            <div role="alert">
                                <Spacing vertical="tiny">
                                    <Banner
                                        id="choice-banner"
                                        type="simple"
                                        appearance="info"
                                        heading="We will review your PR within 24 hours"></Banner>
                                </Spacing>
                            </div>
                        ) : null}
                    </div>
                }`
        : `${exampleState.appearance === 'panel' ? `"Affectionately known as Mega UX"` : `"Team Content"`}`;

    const shouldHaveBadge =
        exampleState.hasBadge && exampleState.appearance !== 'none' && exampleState.appearance !== 'list';
    const badgeExample = shouldHaveBadge
        ? `
                    badgeSlot={
                        <Lozenge isUppercase={true} theme={{backgroundColor: '#b6f0df', color: '#434d5d'}}>
                            New
                        </Lozenge>
                    }`
        : '';


    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        isResizable={true}
                        minWidth={400}
                        componentSlot={
                            <React.Fragment>
                                {exampleState.viewCategory === 'choice' ? (
                                    <div style={parentStyles}>
                                        <React.Fragment>
                <div>
                    <Checkbox
                        {...{
                            appearance: exampleState.appearance,
                            type: exampleState.type,
                        }}
                        checked={isChecked('1')}
                        onChange={() => {
                            toggleChecked('1');
                        }}
                        name="campaign-monitor"
                        label={exampleState.appearance === 'panel' ? `Established 2017` : `UI Services`}
                        id="example-choice-1"
                    />
                </div>
                <div>
                    <Checkbox
                        checked={isChecked('2')}
                        onChange={() => {
                            toggleChecked('2');
                        }}
                        name="campaign-monitor"
                        label={
                            <div>
                                <p>
                                    {exampleState.appearance === 'panel'
                                        ? `We’re not scary, we promise`
                                        : `HTML/CSS Crew`}
                                </p>
                                {isChecked('2') && exampleState.hasBanner ? (
                                    <div role="alert">
                                        <Spacing vertical="tiny">
                                            <Banner
                                                id="choice-banner"
                                                type="simple"
                                                appearance="info"
                                                heading="We will review your PR within 24 hours"></Banner>
                                        </Spacing>
                                    </div>
                                ) : null}
                            </div>
                        }
                        id="example-choice-2"
                    />
                </div>
                <div>
                    <Checkbox
                        checked={isChecked('3')}
                        onChange={() => {
                            toggleChecked('3');
                        }}
                        name="campaign-monitor"
                        label={exampleState.appearance === 'panel' ? `Affectionately known as Mega UX` : `Team Content`}
                        id="example-choice-3"
                    />
                </div>
            </React.Fragment>
                                    </div>
                                ) : (
                                    <div>
                                        <CheckboxNested />
                                    </div>
                                )}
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
                cssCode={exampleState.viewCategory === 'compositions' ? NestedChoiceCSS : undefined}
                overrideOutput={
                    exampleState.viewCategory === 'compositions'
                        ? NestedChoiceCode
                        : `
import React, {useState} from 'react';
import {Checkbox} from '@cmds/checkbox';
import {Spacing} from '@cmds/spacing';

const Example = () => {
  
    const [checkedItems, setCheckedItems] = useState([]);

    const onToggleCheckbox = (id: string) => {

        const newCheckedItems = checkedItems.includes(id) ?
            checkedItems.filter((checkedItem) => checkedItem !== id) : checkedItems.concat(id);

        setCheckedItems(newCheckedItems);
    }
    return (
        <React.Fragment>
            <div>
                <Checkbox
                    checked={checkedItems.includes('1')}
                    name="choice-examples"
                    id="example-choice1"
                    onChange={(event) => {
                        onToggleCheckbox('1');
                    }}
                    label="bannerLabelCode1" 
                />
            </div>
            <div>
                <Checkbox
                    checked={checkedItems.includes('2')}
                    name="choice-examples"
                    id="example-choice2"
                    onChange={(event) => {
                        onToggleCheckbox('2');
                    }}
                    label="bannerLabelCode2" 
                />
            </div>
            <div>
                <Checkbox
                    checked={checkedItems.includes('3')}
                    name="choice-examples"
                    id="example-choice3"
                    onChange={(event) => {
                        onToggleCheckbox('3');
                    }}
                    label="bannerLabelCode3" 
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

export {CheckboxExamples};
