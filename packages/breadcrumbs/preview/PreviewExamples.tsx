import React, {Component} from 'react';
import {Breadcrumbs} from '../src/index';

const examples = [
    {
        name: 'Default',
        component: () => (
            <Breadcrumbs
                data={[
                    {
                        displayValue: 'Hello world',
                        id: 'a',
                        url: 'https://cmds.campmon.com/'
                    },
                    {
                        displayValue: 'Good morning',
                        id: 'b',
                        url: 'https://cmds.campmon.com/'
                    },
                    {
                        displayValue: 'Buona notte',
                        id: 'c',
                        url: 'https://cmds.campmon.com/'
                    }
                ]}
            />
        )
    }
];

export {examples};
