import React, {useState, useEffect, useRef} from 'react';
import {Avatar} from '../src/Avatar';
import {Icon} from '@cmds/icon';
import classNames from 'classnames';

const HelpIcon = (
    <Icon
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        size="medium"
    >
        <path
            d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3m.08 4h.01"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Icon>
);

const controls = [
    {
        name: 'Configuration',
        id: 'configuration',
        type: 'union',
        values: [
            {
                name: 'Default',
                id: 'default',
            },
            {
                name: 'Inside button',
                id: 'button',
            },
        ],
    },
    {
        name: 'Size',
        id: 'size',
        type: 'union',
        values: [
            {
                name: 'Small',
                id: 'small',
            },
            {
                name: 'Base',
                id: 'base',
            },
            {
                name: 'Large',
                id: 'large',
            },
        ],
    },
    {
        name: 'Name',
        id: 'name',
        type: 'union',
        values: [
            {
                name: 'None/empty',
                id: 'empty',
            },
            {
                name: 'Ryan Yu',
                id: 'ryan',
            },
            {
                name: 'Georgie Celestine Cooke',
                id: 'georgie',
            },
            {
                name: 'Richard da Silva',
                id: 'richard',
            },
            {
                name: 'Krystalyn De Mesa',
                id: 'krys',
            },
            {
                name: 'Bruno Berner-Wright',
                id: 'bruno',
            },
            {
                name: 'Alexandria Ocasio-Cortez',
                id: 'alexandria',
            },
            {
                name: 'Brandon Alistair Luke Luhur',
                id: 'brandon',
            },
            {
                name: 'Mary Jane Ng',
                id: 'mj',
            },
            {
                name: 'Jenny d’Orsay',
                id: 'jenny',
            },
            {
                name: 'Ai-my Watts Chang',
                id: 'aimy',
            },
            {
                name: 'Adele',
                id: 'adele',
            },
            {
                name: 'Priya Shankar-McDonald-Brown',
                id: 'priya',
            },
            {
                name: 'Jessica de’Anth-Hansel',
                id: 'jessica',
            },
            {
                name: 'Antonio Clark-d’Jonge',
                id: 'antonio',
            },
            {
                name: 'Lysette Leighton-Amaro Quartz',
                id: 'lysette',
            },
            {
                name: 'Jerry van Leeuwen',
                id: 'jerry',
            },
            {
                name: 'David van Laar Veth',
                id: 'david',
            },
            {
                name: 'Jack Shu Wellington-Chan',
                id: 'jack',
            },
            {
                name: 'lowercase mcdonald',
                id: 'lowercase',
            },
            {
                name: 'Random Company SYD Corp',
                id: 'random',
            },
            {
                name: 'Magic Ball 8',
                id: 'magic',
            },
            {
                name: '日本語',
                id: 'japanese',
            },
            {
                name: 'doughnut boi 🍩🍩🍩',
                id: 'emoji',
            },
            {
                name: '🥛 milk it',
                id: 'emoji2',
            },
        ],
    },
    {
        name: 'Attributes',
        id: 'attributes',
        type: 'options',
        values: [
            {
                name: 'Has Gravatar',
                id: 'hasValidAvatarUrl',
            },
            {
                name: 'Active',
                id: 'isActive',
            },
        ],
    },
    {
        name: 'Custom properties',
        id: 'customProps',
        type: 'options',
        values: [
            {
                name: 'Custom properties',
                id: 'hasCustomProps',
            },
        ],
    },
    {
        name: 'Custom fallback',
        id: 'customFallback',
        type: 'union',
        values: [
            {
                name: 'Text',
                id: 'text',
            },
            {
                name: 'Icon',
                id: 'icon',
            },
            {
                name: 'None',
                id: 'none',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        configuration: 'default',
        size: 'base',
        name: 'empty',
        hasValidAvatarUrl: true,
        isActive: true,
        hasCustomProps: false,
        customFallback: 'none',
    },
}

const InteractiveExample = ({controlState}) => {
    const gravatarUrl = `https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70`;

    const shouldShowName =
        controlState.name !== 'empty' ||
        controlState.hasValidAvatarUrl === false ||
        controlState.hasQuestionMark === false;

    const getExampleName = {
        'empty': undefined,
        'ryan': 'Ryan Yu',
        'georgie': 'Georgie Celestine Cooke',
        'richard': 'Richard da Silva',
        'krys': 'Krystalyn De Mesa',
        'bruno': 'Bruno Berner-Wright',
        'alexandria': 'Alexandria Ocasio-Cortez',
        'brandon': 'Brandon Alistair Luke Luhur',
        'mj': 'Mary Jane Ng',
        'jenny': 'Jenny d’Orsay',
        'aimy': 'Ai-my Watts Chang',
        'adele': 'Adele',
        'priya': 'Priya Shankar-McDonald-Brown',
        'jessica': 'Jessica de’Anth-Hansel',
        'antonio': 'Antonio Clark-d’Jonge',
        'lysette': 'Lysette Leighton-Amaro Quartz',
        'jerry': 'Jerry van Leeuwen',
        'david': 'David van Laar Veth',
        'jack': 'Jack Shu Wellington-Chan',
        'lowercase': 'lowercase mcdonald',
        'random': 'Random Company SYD Corp',
        'magic': 'Magic Ball 8',
        'japanese': '日本語',
        'emoji': 'doughnut boi 🍩🍩🍩',
        'emoji2': '🥛 milk it',
    }

    const getCustomFallback = {
        'text': `lol`,
        'icon': HelpIcon,
    }

    const showAvatarExample = (<Avatar
        id="avatar-example"
        customFallback={controlState.customFallback !== 'none' ? getCustomFallback[controlState.customFallback] : undefined}
        size={controlState.size}
        name={shouldShowName ? getExampleName[controlState.name] : undefined}
        avatarUrl={gravatarUrl}
        hasValidAvatarUrl={controlState.hasValidAvatarUrl}
        isActive={controlState.isActive}
    />);

    const showExample = {
        'default': showAvatarExample,
        'button': <button id="avatar-example" onClick={() => console.log('you clicked ' + getExampleName[controlState.name])}>{showAvatarExample}</button>,
    }

    return (
        <div
            className={classNames({
            'c-preview': true,
            'c-preview--has-custom-properties': controlState.hasCustomProps,
        })}>
            {showExample[controlState.configuration]}
        </div>
    );
}


const examples = [
    {
        name: 'Interactive',
        category: 'Interactive',
        component: InteractiveExample,
        controlSetup,
        codeSample: ({controlState}) => `<MyComponents type="${controlState.type}" appearance="${controlState.appearance}" />`,
    },
];

export {examples};
