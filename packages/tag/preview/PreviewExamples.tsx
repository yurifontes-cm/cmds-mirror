import React, {Component, useState} from 'react';
import {Tag} from '../src/Tag';
import {TagGroup, TagAddButton} from '../src/index';
import {Link} from 'react-router-dom';

const BasicTag = () => (<div>
    <Tag id="newsletter" ariaLabel="Newsletter">Newsletter</Tag>
</div>);

const DisabledTag = () => (<div>
    <Tag
        id="newsletter" ariaLabel="Newsletter" isDismissible={true} onDismiss={() => {
        console.log('dismissed!');
    }} isDisabled={true}>Newsletter</Tag>
</div>);

const RouterTag = () => (<div>
     <Tag id="newsletter" ariaLabel="Newsletter" isDismissible={true} onDismiss={() => {}}>
         <Link to="/newsletter">Newsletter</Link></Tag>
</div>)

const DismissibleTag = () => (<div>
    <Tag
        id="newsletter" ariaLabel="Newsletter" isDismissible={true} onDismiss={() => {
        console.log('dismissed!');
    }}>Newsletter</Tag>
</div>);

const TagGroupExample = () => (<div>
    <TagGroup>
        <Tag id="newsletter" ariaLabel="Newsletter">Newsletter</Tag>
        <Tag id="2020" ariaLabel="2020">2020</Tag>
        <Tag id="dango-fan-club" ariaLabel="Dango fan club">Dango fan club</Tag>
        <TagAddButton id="add-tag" onClick={() => {}}>+ Add tag</TagAddButton>
    </TagGroup>
</div>);

const TagGroupHasReveal = () => (<div>
   Focus the 2020 button or hover the area
    <div className="cmds-g-reveal" style={{width: '500px', height: '200px', border: '1xp solid #f0f'}}>
    <TagGroup>
        <Tag id="newsletter" ariaLabel="Newsletter">Newsletter</Tag>
        <Tag id="2020" ariaLabel="2020"><button>2020</button></Tag>
        <Tag id="dango-fan-club" ariaLabel="Dango fan club">Dango fan club</Tag>
        <TagAddButton hasReveal={true} id="add-tag" onClick={() => {}}>+ Add tag</TagAddButton>
    </TagGroup>
    </div>
</div>);


const controls = [
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Disabled',
                id: 'disabled',
            },
            {
                name: 'Dismissible',
                id: 'dismissible',
            },
            {
                name: 'Linkable tag',
                id: 'hasRouter',
            },
        ],
    },
];


const controlSetup = {
    controls,
    defaultState: {
        disabled: false,
        dismissible: false,
        hasRouter: false,
    },
}

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <div style={{width: '100%'}}>
                                <Tag
                                    ariaLabel="Newsletters"
                                    id="newsletter"
                                    isDisabled={exampleState.disabled}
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
                            </div>
    )
}

const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
    },
    {
        name: 'Basic',
        category: 'Tag',
        component: BasicTag,
    },
    {
        name: 'Disabled',
        category: 'Tag',
        component: DisabledTag,
    },
    {
        name: 'Dismissable',
        category: 'Tag',
        component: DismissibleTag,
    },
    {
        name: 'With link',
        category: 'React router',
        component: RouterTag,
    },
    {
        name: 'Default',
        category: 'TagGroup',
        component: TagGroupExample,
    },
    {
        name: 'Has reveal',
        category: 'TagGroup',
        component: TagGroupHasReveal,
    },
];

export {examples};
