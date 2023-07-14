import React, {Component, useState} from 'react';
import {Tag} from '../src/Tag';
import {TagGroup, TagAddButton} from '../src/index';
import {HashRouter as Router, NavLink} from 'react-router-dom';

const controls = [
    {
        name: 'Type',
        id: 'viewCategory',
        type: 'union',
        values: [
            {
                name: 'Tag',
                id: 'tag',
            },
            {
                name: 'Tag group',
                id: 'tag-group',
            },
            {
                name: 'Tag group with reveal',
                id: 'tag-group-reveal',
            },
        ],
    },
    {
        name: 'Attributes',
        viewCategories: ['tag'],
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Dismissible',
                id: 'dismissible',
            },
        ],
    },
    {
        name: 'Label type',
        viewCategories: ['tag'],
        id: 'labelType',
        type: 'union',
        values: [
            {
                name: 'Not linked',
                id: 'none',
            },
            {
                name: 'Link with router',
                id: 'router',
            },
            {
                name: 'Button element',
                id: 'button',
            },
            {
                name: 'Anchor',
                id: 'anchor',
            },
            {
                name: 'Span element test',
                id: 'span-test',
            },
        ],
    },
    {
        name: 'Theme',
        id: 'theme',
        type: 'union',
        values: [
            {
                name: 'None',
                id: 'theme-none',
            },
            {
                name: 'Dark',
                id: 'dark',
            },
        ],
    }
];


const controlSetup = {
    controls,
    defaultState: {
        viewCategory: 'tag',
        dismissible: false,
        labelType: 'router',
        theme: 'theme-none',
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    const getLabelInner = {
        'none':
            'Newsletters',
        'router':
            <Router>
                {/* the use of NavLink is literally just so the example works! */}
                <NavLink to="/">Newsletters</NavLink>
            </Router>,
        'button':
            <button onClick={() => console.log('clicked button')}>
                Newsletter button
            </button>,
        'anchor':
            <a href="#">
                Link link
            </a>,
        'span-test':
            <span>Newsletters</span>,
    }

    const showExample = {
        'tag':
            <Tag
                ariaLabel="Newsletters"
                id="newsletter"
                isDismissible={exampleState.dismissible}
                onDismiss={() => {
                    console.log('dismissed!');
                }}>
                {getLabelInner[exampleState.labelType]}
            </Tag>,
        'tag-group':
            <TagGroup>
                <Tag id="newsletter" ariaLabel="Newsletter">Newsletter</Tag>
                <Tag id="2020" ariaLabel="2020">2020</Tag>
                <Tag id="dango-fan-club" ariaLabel="Dango fan club">Dango fan club</Tag>
                <TagAddButton id="add-tag" onClick={() => {}}>Add tag</TagAddButton>
                <TagAddButton id="add-tag" onClick={() => {}} />
                <TagAddButton ariaLabel="5 more tags, Add tag" id="add-tag" onClick={() => {}}>5</TagAddButton>
            </TagGroup>,
        'tag-group-reveal':
            <div>
               Focus the 2020 button or hover the area
                <div className="cmds-g-reveal" style={{width: '500px', height: '200px', border: '1xp solid #f0f'}}>
                    <TagGroup>
                        <Tag id="newsletter" ariaLabel="Newsletter">Newsletter</Tag>
                        <Tag id="2020" ariaLabel="2020"><button>2020</button></Tag>
                        <Tag id="dango-fan-club" ariaLabel="Dango fan club">Dango fan club</Tag>
                        <div className="cmds-g-reveal__target"><TagAddButton id="add-tag" onClick={() => {}}>Add tag</TagAddButton></div>
                    </TagGroup>
                </div>
            </div>,
    }

    return (
        <div className={exampleState.theme === 'dark' && 'c-preview-tag-dark-theme'} style={{width: '100%'}}>
            {showExample[exampleState.viewCategory]}

        </div>
    )
}

const examples = [
    {
        name: 'Tag and tag group',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
];

export {examples};
