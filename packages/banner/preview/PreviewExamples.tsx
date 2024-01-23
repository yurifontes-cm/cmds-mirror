import React, {PureComponent, useState} from 'react';
import classNames from 'classnames';
import {Banner} from '../src/index';
import {Button} from '@cmds/button';
import './Preview.css';

const controls = [
    {
        name: 'Appearance',
        id: 'appearance',
        type: 'union',
        values: [
            {
                name: 'Info (default)',
                id: 'info',
            },
            {
                name: 'Error',
                id: 'error',
            },
            {
                name: 'Caution',
                id: 'caution',
            },
            {
                name: 'Success',
                id: 'success',
            },
        ],
    },
    {
        name: 'Type',
        id: 'type',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Simple',
                id: 'simple',
            },
            {
                name: 'Enclosed',
                id: 'enclosed',
            },
        ],
    },
    {
        name: 'Testing',
        id: 'testing',
        type: 'options',
        values: [
            {
                name: 'Has link inheritance test',
                id: 'hasInheritanceTest',
            },
        ],
    },
    {
        name: 'Containe query testing',
        id: 'cqTesting',
        type: 'union',
        values: [
            {
                name: 'Off',
                id: 'off',
            },
            {
                name: 'Container query',
                id: 'on',
            },
            {
                name: 'Container query: no width on parent',
                id: 'no-width',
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
                id: 'isDismissible',
            },
            {
                name: 'Has Icon',
                id: 'hasIcon',
            },
            {
                name: 'No heading',
                id: 'hideHeading',
            },
            {
                name: 'Custom properties',
                id: 'hasCustomProps',
            },
        ],
    },
];

const appearanceContent: {[key: string]: any} = {
    info: {
        heading: 'Your engagement segments are being calculated',
        children:
            <span>It can take up to 48 hours to set up your engagement segments for the first time, but it’s usually less. <a href="#">Learn more</a></span>
    },
    error: {
        heading: 'Your settings can’t be saved',
        children: 'Correct the issues below and try again.',
    },
    caution: {
        heading: 'Before you can send to a list of this size, you’ll need approval',
        children:
            <span>You’ll be prompted to start the approval process when a campaign has been created and this list, or a similar number of subscribers, are added as recipients. <a href="#">Learn more</a></span>,
    },
    success: {
        heading: 'Welcome to the Premier plan',
        children:
            'Thanks for upgrading! You have access to everything you’ve already been enjoying plus the features that are exclusive to Premier.',
    },
};

const controlSetup = {
    controls,
    defaultState: {
        appearance: 'info',
        type: 'default',
        hasIcon: true,
        isDismissible: false,
        hideHeading: false,
        hasInheritanceTest: false,
        cqTesting: 'off',
    },
}

const AdvancedExample = ({controlState}) => {

    const bannerContent = appearanceContent[controlState.appearance];

    return (
        <div className={classNames({
            'c-preview': true,
            'c-preview--has-custom-properties': controlState.hasCustomProps,
            'c-preview--has-cq': controlState.cqTesting === 'on',
            'c-preview--has-cq-no-width': controlState.cqTesting === 'no-width',
        })}>
            <Banner
                type={controlState.type}
                hasIcon={controlState.hasIcon}
                id="preview-banner"
                onClose={controlState.isDismissible ? () => {
                    console.log('close me!');
                } : undefined}
                heading={controlState.hideHeading ? '' : bannerContent.heading}
                appearance={controlState.appearance}>
                    {bannerContent.children}
                    {controlState.hasInheritanceTest && (
                        <div><p>The following is a test of inheritance:</p>
                            <a href="#">anchor tag</a>{' '}
                            <Button
                                id="return-to-share-instructions-step"
                                appearance="link"
                                href="#">
                                View share href link
                            </Button>{' '}
                            <Button
                                id="return-to-share-instructions-step"
                                appearance="link-secondary"
                                href="#">
                                View share href link-secondary
                            </Button>{' '}
                            <Button
                                id="return-to-share-instructions-step"
                                appearance="link"
                                onClick={() => {console.log('hello')}}>
                                View share instructions (onclick link)
                            </Button>{' '}
                            <Button
                                id="return-to-share-instructions-step"
                                appearance="link-secondary"
                                onClick={() => {console.log('hello')}}>
                                View share onclick link-secondary
                            </Button>
                        </div>
                    )}
            </Banner>
            {controlState.cqTesting === 'no-width' && (
            <Banner
                type={controlState.type}
                hasIcon={controlState.hasIcon}
                id="preview-banner"
                onClose={controlState.isDismissible ? () => {
                    console.log('close me!');
                } : undefined}
                heading={controlState.hideHeading ? '' : bannerContent.heading}
                appearance={controlState.appearance}>
                    {bannerContent.children}
                    {controlState.hasInheritanceTest && (
                        <div><p>The following is a test of inheritance:</p>
                            <a href="#">anchor tag</a>{' '}
                            <Button
                                id="return-to-share-instructions-step"
                                appearance="link"
                                href="#">
                                View share href link
                            </Button>{' '}
                            <Button
                                id="return-to-share-instructions-step"
                                appearance="link-secondary"
                                href="#">
                                View share href link-secondary
                            </Button>{' '}
                            <Button
                                id="return-to-share-instructions-step"
                                appearance="link"
                                onClick={() => {console.log('hello')}}>
                                View share instructions (onclick link)
                            </Button>{' '}
                            <Button
                                id="return-to-share-instructions-step"
                                appearance="link-secondary"
                                onClick={() => {console.log('hello')}}>
                                View share onclick link-secondary
                            </Button>
                        </div>
                    )}
            </Banner>
            )}
        </div>
    );
}


export const examples = [
    {
        name: 'Banner',
        component: AdvancedExample,
        category: 'Interactive',
        controlSetup,
        description: <p>Hey hows it going</p>,
        codeSample: ({controlState}) => `<Banner type="${controlState.type}" appearance="${controlState.appearance}" />`,
    },
];
