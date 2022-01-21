import React, {useState, useEffect, useRef} from 'react';
import {Avatar} from '../src/Avatar';

const controls = [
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
                id: 'none',
            },
            {
                name: 'Georgie Cooke',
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
                name: 'Brandon Alistair Luhur',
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
                name: 'Random Company SYD Corp',
                id: 'random',
            },
            {
                name: 'Magic Ball 8',
                id: 'magic',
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
                id: 'hasGravatar',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        size: 'base',
        name: 'none',
        hasGravatar: true,
    },
}

const InteractiveExample = ({controlState}) => {
    const gravatarUrl = `https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70`;

    const shouldShowName = controlState.name !== 'none' || controlState.hasGravatar === false;
    const shouldShowGravatar = controlState.name !== 'none' && controlState.hasGravatar === true;

    const getExampleName = {
        'none': undefined,
        'georgie': 'Georgie Cooke',
        // 'richard': ['Richard', 'da Silva'],
        // 'krys': ['Krystalyn', 'De Mesa'],
        // 'bruno': ['Bruno', 'Berner-Wright'],
        // 'alexandria': ['Alexandria', 'Ocasio-Cortez'],
        // 'brandon': ['Brandon Alistair', 'Luhur'],
        // 'mj': ['Mary Jane', 'Ng'],
        // 'jenny': ['Jenny', 'd’Orsay'],
        // 'aimy': ['Ai-my', 'Watts Chang'],
        // 'adele': 'Adele',
        // 'priya': ['Priya', 'Shankar-McDonald-Brown'],
        // 'jessica': ['Jessica', 'de’Anth-Hansel'],
        // 'antonio': ['Antonio', 'Clark-d’Jonge'],
        // 'lysette': ['Lysette', 'Leighton-Amaro Quartz'],
        // 'jerry': ['Jerry', 'van Leeuwen'],
        // 'david': ['David', 'van Laar Veth'],

        'richard': 'Richard da Silva',
        'krys': 'Krystalyn De Mesa',
        'bruno': 'Bruno Berner-Wright',
        'alexandria': 'Alexandria Ocasio-Cortez',
        'brandon': 'Brandon Alistair Luhur',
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
        'random': 'Random Company SYD Corp',
        'magic': 'Magic Ball 8',
    }

    return (
        <div>
            <Avatar
                size={controlState.size}
                name={shouldShowName ? getExampleName[controlState.name] : undefined}
                avatarUrl={shouldShowGravatar ? gravatarUrl : undefined}
            />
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
    }
];

export {examples};
