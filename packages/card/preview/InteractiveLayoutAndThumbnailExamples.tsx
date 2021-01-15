import React, {useState} from 'react';
import {CardLayout} from '@cmds/card-layout';
import {Card} from '../src/index';
import './Preview.css';

const controls = [
    {
        name: 'Thumbnail size',
        id: 'thumbnailSize',
        type: 'union',
        values: [
            {
                name: 'Small (default)',
                id: 'small',
            },
            {
                name: 'Medium',
                id: 'medium',
            },
            {
                name: 'Large',
                id: 'large',
            },
        ],
    },
    {
        name: 'Layout',
        id: 'layout',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Gallery',
                id: 'gallery',
            },
            {
                name: 'Full width',
                id: 'full-width',
            },
        ],
    },
    {
        name: 'Variants',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Loading state',
                id: 'isLoading',
                disableRule: (exampleState: any) => {
                    return exampleState.thumbnail === 'none';
                },
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        layout: 'default',
        thumbnailSize: 'small',
        isLoading: false,
    },
}


const LayoutAndThumbnailExamples = ({controlState: exampleState}) => {

    const cardActions = [
        {
            id: 'duplicate',
            name: 'Duplicate',
            onClick: () => {
                console.log('you clicked duplicate:', '1');
            },
        },
        {
            id: 'design-spam-test',
            name: 'Run a design and spam test',
            onClick: () => {
                console.log('you clicked run a design and spam test:', '2');
            },
        },
        {
            id: 'delete-campaign',
            name: 'Delete',
            onClick: () => {
                console.log('you clicked delete:', '3');
            },
            isDestructiveAction: true,
        },
    ];

    const showFirstCard = () => (
        <Card
            id="first"
            isLoading={exampleState.isLoading}
            thumbnailSize={exampleState.thumbnailSize}
            layout={exampleState.layout}
            actions={exampleState.layout === 'default' ? cardActions : undefined}
            title="I saw you in black and white, bathed in the city light, got lost in the glare, couldn’t see you there"
            titleContent={
                <span className="cmds-typography-title-1">I saw you in black and white, bathed in the city light, got lost in the glare, couldn’t see you there</span>
            }
            subtitle={exampleState.thumbnailSize !== 'large' && 'Last edited 14 Jan 2021'}
            thumbnailUrl="https://i.pinimg.com/736x/95/c1/fb/95c1fb955e6d9711e43d5961562a68dd--mariana-trench-josh-ramsay.jpg"
            href="https://cmds.campmon.com/"
            customActionSlot={
                exampleState.layout === 'gallery' &&
                <div style={{display: 'grid', gridGap: '0.5rem', gridTemplateColumns: 'max-content max-content'}}>
                    <button
                        style={{
                        border: '1px solid #e9ebef',
                        borderRadius: '0.1875rem',
                        color: '#434d5d',
                        display: 'inline-block',
                        lineHeight: '1',
                        outline: '0',
                        padding: '0.5rem 1rem',
                        textDecoration: 'none',
                    }}>Select</button>
                    <button
                        style={{
                        border: '1px solid transparent',
                        borderRadius: '0.1875rem',
                        color: '#434d5d',
                        display: 'inline-block',
                        lineHeight: '1',
                        outline: '0',
                        padding: '0.5rem 1rem',
                        textDecoration: 'none',
                    }}>Preview</button>
                </div>
            }
        >
            {exampleState.thumbnailSize === 'small' && 'Can we we forgive and forget, can we lay to rest, can we catch a breath'}
        </Card>
    );

    const showSecondCard = () => (
        <Card
            id="second"
            isLoading={exampleState.isLoading}
            layout={exampleState.layout}
            actions={exampleState.layout === 'default' ? cardActions : undefined}
            thumbnailSize={exampleState.thumbnailSize}
            title="You’ve changed but it’s not enough, in doubt it’s insidious"
            subtitle={exampleState.thumbnailSize !== 'large' && 'Last edited 14 Jan 2021'}
            thumbnailUrl="https://image-ticketfly.imgix.net/00/03/08/92/36-og.JPG?w=500&h=750"
            href="https://cmds.campmon.com/"
            customActionSlot={
                exampleState.layout === 'gallery' &&
                <div style={{display: 'grid', gridGap: '0.5rem', gridTemplateColumns: 'max-content max-content'}}>
                    <button
                        style={{
                        border: '1px solid #e9ebef',
                        borderRadius: '0.1875rem',
                        color: '#434d5d',
                        display: 'inline-block',
                        lineHeight: '1',
                        outline: '0',
                        padding: '0.5rem 1rem',
                        textDecoration: 'none',
                    }}>Select</button>
                    <button
                        style={{
                        border: '1px solid transparent',
                        borderRadius: '0.1875rem',
                        color: '#434d5d',
                        display: 'inline-block',
                        lineHeight: '1',
                        outline: '0',
                        padding: '0.5rem 1rem',
                        textDecoration: 'none',
                    }}>Preview</button>
                </div>
            }
        >
            {exampleState.thumbnailSize === 'small' && 'I’ve thrown my head back, heart under attack, straight to the test, like a thunderclap'}
        </Card>
    );

    if (exampleState.layout === 'full-width') {
        return (
            <div style={{display: 'flex', flexDirection: 'column'}}>
                <div style={{marginBottom: '2rem'}}>
                    {showFirstCard()}
                </div>
                {showSecondCard()}
            </div>
        );
    }


        return (
            <CardLayout>
                {showFirstCard()}
                {showSecondCard()}
            </CardLayout>
        );

}

const interactiveLayoutAndThumbnailExamples = [
    {
        name: 'Layout + Thumbnail size',
        category: 'Interactive',
        component: LayoutAndThumbnailExamples,
        controlSetup,
    },
];

export {interactiveLayoutAndThumbnailExamples};
