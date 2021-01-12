import React, {useState} from 'react';
import {CardLayout} from '@cmds/card-layout';
import {Card} from '../src/index';
import './Preview.css';

const controls = [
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
];

const controlSetup = {
    controls,
    defaultState: {
        layout: 'default',
    },
}


const InteractiveLayoutExample = ({controlState: exampleState}) => {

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

    if (exampleState.layout === 'full-width') {
        return (
            <div>
                <div style={{marginBottom: '2rem'}}>
                    <Card
                    id="first"
                    layout={exampleState.layout}
                    actions={exampleState.layout == 'default' ? cardActions : undefined}
                    title="This is a Box in disguise"
                    subtitle="Last edited 21 Oct 2019"
                    thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
                    href="https://cmds.campmon.com/"
                    customActionSlot={
                        exampleState.layout === 'gallery' &&
                        <div style={{display: 'grid', gridGap: '0.5rem', gridTemplateColumns: 'max-content max-content'}}>
                            <button style={{
                                border: '1px solid #e9ebef',
                                borderRadius: '0.1875rem',
                                color: '#434d5d',
                                display: 'inline-block',
                                lineHeight: '1',
                                outline: '0',
                                padding: '0.5rem 1rem',
                                textDecoration: 'none',
                            }}>Select</button>
                            <button style={{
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
                        Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
                    </Card>
                </div>
                <Card
                    id="second"
                    layout={exampleState.layout}
                    actions={exampleState.layout == 'default' ? cardActions : undefined}
                    title="Crowdin’ my icebox"
                    subtitle="Last edited 21 Oct 2019"
                    thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fsmallworlddoggie.com%2Fwp-content%2Fuploads%2F2014%2F04%2Fdogs1.jpg&f=1&nofb=1"
                    href="https://cmds.campmon.com/"
                    customActionSlot={
                        exampleState.layout === 'gallery' &&
                        <div style={{display: 'grid', gridGap: '0.5rem', gridTemplateColumns: 'max-content max-content'}}>
                            <button style={{
                                border: '1px solid #e9ebef',
                                borderRadius: '0.1875rem',
                                color: '#434d5d',
                                display: 'inline-block',
                                lineHeight: '1',
                                outline: '0',
                                padding: '0.5rem 1rem',
                                textDecoration: 'none',
                            }}>Select</button>
                            <button style={{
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
                />
            </div>
        );
    }

    else {
        return (
            <CardLayout>
                <Card
                    id="first"
                    layout={exampleState.layout}
                    actions={exampleState.layout == 'default' ? cardActions : undefined}
                    title="This is a Box in disguise"
                    subtitle="Last edited 21 Oct 2019"
                    thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.backpacker.com%2F.image%2Ft_share%2FMTU2Mzk0NDU5ODQ2NjgxOTAz%2F23158166954_7643010070_k.jpg&f=1&nofb=1"
                    href="https://cmds.campmon.com/"
                    customActionSlot={
                        exampleState.layout === 'gallery' &&
                        <div style={{display: 'grid', gridGap: '0.5rem', gridTemplateColumns: 'max-content max-content'}}>
                            <button style={{
                                border: '1px solid #e9ebef',
                                borderRadius: '0.1875rem',
                                color: '#434d5d',
                                display: 'inline-block',
                                lineHeight: '1',
                                outline: '0',
                                padding: '0.5rem 1rem',
                                textDecoration: 'none',
                            }}>Select</button>
                            <button style={{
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
                    Supporting text woop dee doo dddoooon’t sit down ’cause I’ve moved your chair
                </Card>
                <Card
                    id="second"
                    layout={exampleState.layout}
                    actions={exampleState.layout == 'default' ? cardActions : undefined}
                    title="Crowdin’ my icebox"
                    subtitle="Last edited 21 Oct 2019"
                    thumbnailUrl="https://external-content.duckduckgo.com/iu/?u=http%3A%2F%2Fsmallworlddoggie.com%2Fwp-content%2Fuploads%2F2014%2F04%2Fdogs1.jpg&f=1&nofb=1"
                    href="https://cmds.campmon.com/"
                    customActionSlot={
                        exampleState.layout === 'gallery' &&
                        <div style={{display: 'grid', gridGap: '0.5rem', gridTemplateColumns: 'max-content max-content'}}>
                            <button style={{
                                border: '1px solid #e9ebef',
                                borderRadius: '0.1875rem',
                                color: '#434d5d',
                                display: 'inline-block',
                                lineHeight: '1',
                                outline: '0',
                                padding: '0.5rem 1rem',
                                textDecoration: 'none',
                            }}>Select</button>
                            <button style={{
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
                />
            </CardLayout>
        );
    }
}

const interactiveLayoutExamples = [
    {
        name: 'Layout',
        category: 'Interactive',
        component: InteractiveLayoutExample,
        controlSetup,
    },
];

export {interactiveLayoutExamples};
