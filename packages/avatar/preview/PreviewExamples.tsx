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
        name: 'Configuration',
        id: 'config',
        type: 'union',
        values: [
            {
                name: 'Gravatar and name',
                id: 'gravatar-and-name',
            },
            {
                name: 'Gravatar',
                id: 'gravatar',
            },
            {
                name: 'Name only',
                id: 'name',
            },
            {
                name: 'No Gravatar or name',
                id: 'no-gravatar-or-name',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        size: 'base',
        config: 'gravatar',
    },
}

const InteractiveExample = ({controlState}) => {
    const gravatarUrl = `https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70`;

    const shouldShowName = controlState.config === 'name' || controlState.config === 'gravatar-and-name';
    const shouldShowGravatar = controlState.config === 'gravatar' || controlState.config === 'gravatar-and-name';

    return (
        <div>
            <Avatar
                size={controlState.size}
                name={shouldShowName ? 'Georgie Cooke' : undefined}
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
