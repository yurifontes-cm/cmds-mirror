import React, {useState, useEffect} from 'react';
import {getPropsFromQueryString, setQueryFromState} from '../../../utils';
import {ExampleControls} from '../../../components/ExampleControls';
import {ExampleRender} from '../../../components/ExampleRender';
import {ExampleCode} from '../../../components/ExampleCode';
import {ConditionalProperty} from '../../../components/ExampleCode/ExampleCode';
import {Link} from 'react-router-dom';
import {Tag, TagGroup, TagAddButton} from '@cmds/tag';

/**
 * 1. The rules for controls, code generation also uses these to figure out what to do.
 */
const controls = [
    {
        name: 'Composition',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Individual tag',
                id: 'tag',
            },
            {
                name: 'TagGroup with TagAddButton',
                id: 'tag-group',
            },
        ],
    },
    {
        name: 'TagAddButton type',
        viewCategories: ['tag-group'],
        id: 'tagAdd',
        type: 'union',
        values: [
            {
                name: '“Add tag” text',
                id: 'add-tag',
            },
            {
                name: 'Plus icon only',
                id: 'empty',
            },
            {
                name: 'Plus icon with number',
                id: 'plus-number',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Dismissible',
                id: 'dismissible',
            },
            {
                name: 'Linkable tag',
                id: 'hasRouter',
            },
            {
                name: 'Show TagAddButton on hover',
                id: 'showTagAddOnHover',
                hideOption: (exampleState: any) => {
                    return exampleState.viewCategory === 'tag';
                }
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

const TagExamples = () => {
    const [exampleState, setExampleState] = useState<any>({
        viewCategory: 'tag',
        tagAdd: 'add-tag',
        disabled: false,
        dismissible: false,
        hasRouter: false,
        showTagAddOnHover: false,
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

    const showTag = (
        <Tag
            ariaLabel="Newsletters"
            id="newsletter"
            isDismissible={exampleState.dismissible}
            onDismiss={() => {
                console.log('dismissed!');
            }}>
            {exampleState.hasRouter ? (
                <React.Fragment>
                    <Link to="/">Newsletters</Link>
                </React.Fragment>
            ) : (
                'Newsletters'
            )}
        </Tag>
    );

    const getTagAddButton = {
        'add-tag': <TagAddButton id="example-add-tag" onClick={() => {}}>Add tag</TagAddButton>,
        'empty': <TagAddButton id="example-add-tag" onClick={() => {}} />,
        'plus-number': <TagAddButton id="example-add-tag" onClick={() => {}}>6</TagAddButton>
    }

    const showTagGroup = (showButtonOnHover: boolean) => {
        return showButtonOnHover ? (
            <div className="cmds-g-reveal">
                <TagGroup>
                    <Tag isDismissible={exampleState.dismissible} id="newsletter" ariaLabel="Newsletter">{exampleState.hasRouter ? <button>Newsletter</button> : 'Newsletter'}</Tag>
                    <Tag isDismissible={exampleState.dismissible} id="2020" ariaLabel="2020">{exampleState.hasRouter ? <button>2020</button> : '2020'}</Tag>
                    <Tag isDismissible={exampleState.dismissible} id="dango-fan-club" ariaLabel="Dango fan club">{exampleState.hasRouter ? <button>Dango fan club</button> : 'Dango fan club'}</Tag>
                    <div className="cmds-g-reveal__target">{getTagAddButton[exampleState.tagAdd]}</div>
                </TagGroup>
            </div>
        ) : (
            <TagGroup>
                <Tag isDismissible={exampleState.dismissible} id="newsletter" ariaLabel="Newsletter">{exampleState.hasRouter ? <button>Newsletter</button> : 'Newsletter'}</Tag>
                <Tag isDismissible={exampleState.dismissible} id="2020" ariaLabel="2020">{exampleState.hasRouter ? <button>2020</button> : '2020'}</Tag>
                <Tag isDismissible={exampleState.dismissible} id="dango-fan-club" ariaLabel="Dango fan club">{exampleState.hasRouter ? <button>Dango fan club</button> : 'Dango fan club'}</Tag>
                {getTagAddButton[exampleState.tagAdd]}
            </TagGroup>
        );
    };

    const getTagAddButtonCode = {
        'add-tag': `<TagAddButton id="example-add-tag" onClick={() => {}}>Add tag</TagAddButton>`,
        'empty': `<TagAddButton id="example-add-tag" onClick={() => {}} />`,
        'plus-number': `<TagAddButton id="example-add-tag" onClick={() => {}}>6</TagAddButton>`
    };

    const showTagGroupHoverCode = `<div className="cmds-g-reveal">
            <TagGroup>
                <Tag id="newsletter" ariaLabel="Newsletter">${
                    exampleState.hasRouter
                        ? `
                    <button>Newsletter</button>
                `
                        : `Newsletter`}${
                    exampleState.isDismissible ? `isDismissible={true} onDismiss={() => console.log('Tag removed')}` : ''}</Tag>
                <Tag id="2020" ariaLabel="2020">${
                    exampleState.hasRouter
                        ? `
                    <button>2020</button>
                `
                        : `2020`}${
                    exampleState.isDismissible ? `isDismissible={true} onDismiss={() => console.log('Tag removed')}` : ''}</Tag>
                <Tag id="dango-fan-club" ariaLabel="Dango fan club">${
                    exampleState.hasRouter
                        ? `
                    <button>Dango fan club</button>
                `
                        : `Dango fan club`}${
                    exampleState.isDismissible ? `isDismissible={true} onDismiss={() => console.log('Tag removed')}` : ''}</Tag>
                <div className="cmds-g-reveal__target">
                    ${getTagAddButtonCode[exampleState.tagAdd]}
                </div>
            </TagGroup>
        </div>`;

    const showTagGroupCode = `<TagGroup>
            <Tag id="newsletter" ariaLabel="Newsletter">${
                exampleState.hasRouter
                    ? `
                <button>Newsletter</button>
            `
                    : `Newsletter`}${
                exampleState.isDismissible ? `isDismissible={true} onDismiss={() => console.log('Tag removed')}` : ''}</Tag>
            <Tag id="2020" ariaLabel="2020">${
                exampleState.hasRouter
                    ? `
                <button>2020</button>
            `
                    : `2020`}${
                exampleState.isDismissible ? `isDismissible={true} onDismiss={() => console.log('Tag removed')}` : ''}</Tag>
            <Tag id="dango-fan-club" ariaLabel="Dango fan club">${
                exampleState.hasRouter
                    ? `
                <button>Dango fan club</button>
            `
                    : `Dango fan club`}${
                exampleState.isDismissible ? `isDismissible={true} onDismiss={() => console.log('Tag removed')}` : ''}</Tag>
            ${getTagAddButtonCode[exampleState.tagAdd]}
        </TagGroup>`;

    const getExampleCode = {
        'tag': `<Tag
            ariaLabel="Newsletters"
            id="newsletter"${
                    exampleState.dismissible
                        ? `
            isDismissible={true}
            onDismiss={() => {
                console.log('Tag removed');
            }}`
                        : ``
                }>
            ${exampleState.hasRouter ? `<Link to="/">Newsletters</Link> // can also be a button element` : `Newsletters`}
        </Tag>`,
        'tag-group': `${exampleState.showTagAddOnHover ? showTagGroupHoverCode : showTagGroupCode}`,
    };

    return (
        <div>
            <div className="cmds-docs-example-panel">
                <div style={{display: 'grid', gridTemplateColumns: '1fr 250px'}}>
                    <ExampleRender
                        componentSlot={
                            <div style={{width: '100%'}}>
                                {exampleState.viewCategory === 'tag' ? showTag : showTagGroup(exampleState.showTagAddOnHover)}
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
                name="Tag"
                exampleState={exampleState}
                controls={controls}
                conditionalProperties={conditionalProperties}
                mappedOptions={mappedOptions}
                overrideOutput={`
import React, {useState} from 'react';
import {Tag${exampleState.viewCategory === 'tag-group' ? `, TagGroup, TagAddButton` : ''}} from '@cmds/tag';

const Example = () => {
    return (
        ${getExampleCode[exampleState.viewCategory]}
    );
}

export {Example};
`}
            />
        </div>
    );
};

export {TagExamples};
