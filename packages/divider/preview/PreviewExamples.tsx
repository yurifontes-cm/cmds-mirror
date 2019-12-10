import React, {useState} from 'react';
import {Divider} from '../src';

const toggleNoneDivider = () => {
    const [isActive, setActive] = useState(true);

    return (
        <React.Fragment>
            <p>Text before Divider</p>
            <Divider spacing={isActive ? 'large' : 'none'} />
            <p>Text after Divider</p>
            <button
                style={{backgroundColor: 'peachpuff', border: '1px solid #df9f66', borderRadius: '3px', marginTop: '2rem', padding: '0.5rem 1rem'}}
                onClick={() => {
                    setActive(!isActive);
                }}>
                Change Divider spacing
            </button>
        </React.Fragment>
    );
};

const examples = [
    {
        name: 'Default – none',
        component: () => (
            <div>
                <Divider />
                <Divider />
                <Divider />
            </div>
        )
    },
    {
        name: 'Spacing small',
        component: () => (
            <div>
                <Divider spacing="small" />
                <Divider spacing="small" />
                <Divider spacing="small" />
            </div>
        )
    },
    {
        name: 'Spacing base',
        component: () => (
            <div>
                <Divider spacing="base" />
                <Divider spacing="base" />
                <Divider spacing="base" />
            </div>
        )
    },
    {
        name: 'Spacing large',
        component: () => (
            <div>
                <Divider spacing="large" />
                <Divider spacing="large" />
                <Divider spacing="large" />
            </div>
        )
    },
    {
        name: 'Spacing medium',
        component: () => (
            <div>
                <Divider spacing="medium" />
                <Divider spacing="medium" />
                <Divider spacing="medium" />
            </div>
        )
    },
    {
        name: 'Spacing x-large',
        component: () => (
            <div>
                <Divider spacing="x-large" />
                <Divider spacing="x-large" />
                <Divider spacing="x-large" />
            </div>
        )
    },
    {
        name: 'Spacing xx-large',
        component: () => (
            <div>
                <Divider spacing="xx-large" />
                <Divider spacing="xx-large" />
                <Divider spacing="xx-large" />
            </div>
        )
    },
    {
        category: 'Conditional',
        name: 'Toggle Divider spacing none',
        component: toggleNoneDivider,
    },
];

export {examples};
