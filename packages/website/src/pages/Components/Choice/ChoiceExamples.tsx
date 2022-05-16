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
import {Input} from '@cmds/input';
import {Lozenge} from '@cmds/lozenge';
import classNames from 'classnames';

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
                name: 'Choice',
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
        name: 'Type',
        viewCategories: ['choice'],
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Radio',
                id: 'radio',
                disableRule: (exampleState: any) => {
                    return exampleState.appearance === 'list';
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
        viewCategories: ['choice'],
        id: 'appearance',
        type: 'select',
        enableRule: (event: any, exampleState: any) => {
            return {
                // whenever there is a change in the select, reset these values.
                // the `hasBanner` only appears for id `none` so this works for now
                // ExampleControls.tsx may need to be refined if there is a more complex case
                hasBanner: false,
            };
        },
        values: [
            {
                name: 'None',
                id: 'none',
            },
            {
                name: 'List',
                id: 'list',
                hideOption: (exampleState: any) => {
                    return exampleState.type === 'radio' || exampleState.isHorizontal === true;
                },
            },
            {
                name: 'Panel',
                id: 'panel',
            },
            {
                name: 'Compact panel',
                id: 'compact-panel',
            },
            {
                name: 'Base panel',
                id: 'base-panel',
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
            {
                name: 'Banner (select HTML/CSS Crew)',
                id: 'hasBanner',
                hideOption: (exampleState: any) => {
                    return exampleState.appearance !== 'none' || exampleState.isHorizontal === true;
                },
            },
            {
                name: 'Lozenge',
                id: 'hasLozenge',
                hideOption: (exampleState: any) => {
                    return exampleState.appearance === 'none';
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

const ChoiceNested = () => {
    const [topCategory, setTopCategory] = useState('1');

    const [inputText, setInputText] = useState('Lunchtime ramen');

    return (
        <div
            style={{
                display: 'grid',
                gridGap: '0.25rem',
            }}>
            <div>
                <Choice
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
                <Choice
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
                <Choice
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
                <Choice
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

const ChoiceExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        appearance: 'none',
        type: 'checkbox',
        isHorizontal: false,
        viewCategory: 'choice',
        compositionType: 'nested',
        hasBanner: false,
        hasLozenge: false,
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
        : {display: 'grid', gridGap: exampleState.hasLozenge ? '16px' : '8px', width: '350px'};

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

    const shouldHaveLozenge =
        exampleState.hasLozenge && exampleState.appearance !== 'none' && exampleState.appearance !== 'list';
    const lozengeExample = shouldHaveLozenge
        ? `
                    lozengeSlot={
                        <Lozenge isUppercase={true} theme={{backgroundColor: '#b6f0df', color: '#434d5d'}}>
                            New
                        </Lozenge>
                    }`
        : '';

    const lozenge = shouldHaveLozenge ? (
        <Lozenge isUppercase={true} theme={{backgroundColor: '#b6f0df', color: '#434d5d'}}>
            New
        </Lozenge>
    ) : (
        undefined
    );

    const showListAppearanceExample = () => (
        <React.Fragment>
            <Choice
                appearance="list"
                type="checkbox"
                checked={isChecked('1')}
                onChange={() => {
                    toggleChecked('1');
                }}
                name="campaign-monitor"
                label="UI Services"
                id="example-choice-1"
            />
            <Choice
                appearance="list"
                type="checkbox"
                checked={isChecked('2')}
                onChange={() => {
                    toggleChecked('2');
                }}
                name="campaign-monitor"
                label={
                    <div>
                        <p>HTML/CSS Crew</p>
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
            <Choice
                appearance="list"
                type="checkbox"
                checked={isChecked('3')}
                onChange={() => {
                    toggleChecked('3');
                }}
                name="campaign-monitor"
                label="Team Content"
                id="example-choice-3"
            />
        </React.Fragment>
    );

    const showNonListAppearanceExample = () => {
        return exampleState.appearance === 'base-panel' ? (
            <React.Fragment>
                <div>
                    <Choice
                        {...{
                            type: exampleState.type,
                            hasBanner: exampleState.hasBanner,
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
                                    <h2 className="cmds-typography-subtitle">Reuse a past email</h2>
                                    <p className="cmds-font-size--small">
                                        Perfect for saving time if this email is similar to a previous one.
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
                        lozengeSlot={lozenge}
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
                                        Browse your saved templates or get started with one of our themes.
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
                                    <h2 className="cmds-typography-subtitle">Plain text email</h2>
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
                        }}
                        checked={isChecked('1')}
                        onChange={() => {
                            toggleChecked('1');
                        }}
                        name="campaign-monitor"
                        label={exampleState.appearance === 'panel' ? `Established 2017` : `UI Services`}
                        id="example-choice-1"
                        heading={exampleState.appearance === 'panel' ? `UI Services` : null}
                    />
                </div>
                <div>
                    <Choice
                        {...{
                            appearance: exampleState.appearance,
                            type: exampleState.type,
                            hasBanner: exampleState.hasBanner,
                        }}
                        lozengeSlot={lozenge}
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
                        heading={exampleState.appearance === 'panel' ? `HTML/CSS crew` : ''}
                    />
                </div>
                <div>
                    <Choice
                        {...{
                            appearance: exampleState.appearance,
                            type: exampleState.type,
                        }}
                        checked={isChecked('3')}
                        onChange={() => {
                            toggleChecked('3');
                        }}
                        name="campaign-monitor"
                        label={exampleState.appearance === 'panel' ? `Affectionately known as Mega UX` : `Team Content`}
                        id="example-choice-3"
                        heading={exampleState.appearance === 'panel' ? `Team Content` : null}
                    />
                </div>
            </React.Fragment>
        );
    };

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
                                        {exampleState.appearance === 'list'
                                            ? showListAppearanceExample()
                                            : showNonListAppearanceExample()}
                                    </div>
                                ) : (
                                    <div>
                                        <ChoiceNested />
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
import {Choice} from '@cmds/choice';
import {Spacing} from '@cmds/spacing';
import {CopyIcon} from '@cmds/icon';

const Example = () => {
    ${
        exampleState.type === 'checkbox'
            ? `
    const [checkedItems, setCheckedItems] = useState([]);

    const onToggleCheckbox = (id: string) => {

        const newCheckedItems = checkedItems.includes(id) ?
            checkedItems.filter((checkedItem) => checkedItem !== id) : checkedItems.concat(id);

        setCheckedItems(newCheckedItems);
    }`
            : `
    const [checkedRadio, setCheckedRadio] = useState('');`
    }

    return (
        <React.Fragment>
            <div>
                <Choice
                    checked={${
                        exampleState.type === 'checkbox' ? `checkedItems.includes('1')` : `checkedRadio === '1'`
                    }}
                    name="choice-examples"
                    id="example-choice1"
                    onChange={(event) => {
                        ${exampleState.type === 'checkbox' ? `onToggleCheckbox('1');` : `setCheckedRadio('1');`}
                    }}
                    label=${
                        exampleState.appearance === 'base-panel'
                            ? `{
                        <div>
                            <Spacing between="small">
                                <CopyIcon size="base" />
                                <h2 className="cmds-typography-subtitle">Reuse a past email</h2>
                                <p className="cmds-font-size--small">
                                    Perfect for saving time if this email is similar to a previous one.
                                </p>
                            </Spacing>
                        </div>
                    }`
                            : `${bannerLabelCode1}`
                    }
                    type="${exampleState.type}"
                    appearance="${exampleState.appearance}" ${
                              exampleState.appearance === 'panel'
                                  ? `
                    heading="UI Services"`
                                  : ``
                          }
                />
            </div>
            <div>
                <Choice
                    checked={${
                        exampleState.type === 'checkbox' ? `checkedItems.includes('2')` : `checkedRadio === '2'`
                    }}
                    name="choice-examples"
                    id="example-choice2"
                    onChange={(event) => {
                        ${exampleState.type === 'checkbox' ? `onToggleCheckbox('2');` : `setCheckedRadio('2');`}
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
                            : `${bannerLabelCode2}`
                    }
                    type="${exampleState.type}"
                    appearance="${exampleState.appearance}" ${
                              exampleState.appearance === 'panel'
                                  ? `
                    heading="HTML/CSS Crew"`
                                  : ``
                          }${exampleState.hasLozenge ? lozengeExample : ''}
                />
            </div>
            <div>
                <Choice
                    checked={${
                        exampleState.type === 'checkbox' ? `checkedItems.includes('3')` : `checkedRadio === '3'`
                    }}
                    name="choice-examples"
                    id="example-choice3"
                    onChange={(event) => {
                        ${exampleState.type === 'checkbox' ? `onToggleCheckbox('3');` : `setCheckedRadio('3');`}
                    }}
                    label=${
                        exampleState.appearance === 'base-panel'
                            ? `{
                        <div>
                            <Spacing between="small">
                                <CopyIcon size="base" />
                                <h2 className="cmds-typography-subtitle">Use a template</h2>
                                <p className="cmds-font-size--small">
                                    Browse your saved templates or get started with one of our themes.
                                </p>
                            </Spacing>
                        </div>
                    }`
                            : `${bannerLabelCode3}`
                    }
                    type="${exampleState.type}"
                    appearance="${exampleState.appearance}" ${
                              exampleState.appearance === 'panel'
                                  ? `
                    heading="Team Content"`
                                  : ``
                          }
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

export {ChoiceExamples};
