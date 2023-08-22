import React, {Component, useState} from 'react';
import {Toast, Toaster} from '../src';
import {Button} from '@cmds/button';

const controls = [
];

const controlSetup = {
    controls,
    defaultState: {},
};



export const addToastExample = [
    {
        controlSetup,
        name: 'Add toast',
        category: 'Interactive',
        component: () => {
            const [bread, createToast] = useState([
                {
                    id: 'duplicate-hungry-ghost',
                    text: 'Duplicating ‘Hungry Ghost – Violent Soho',
                    appearance: 'caution',
                },
                {
                    id: 'duplicate-waking-the-fallen',
                    text: 'Successfully duplicated ‘Waking the Fallen – Avenged Sevenfold’.',
                    appearance: 'success',
                },
            ]);

            const addBread = () => {
                createToast([
                    {
                        id: 'aw-yes',
                        text: 'You made toast! Aw yeeesss',
                        appearance: 'success',
                    },
                    ...bread,
                ]);
            };

            return (
                <div
                    style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        zIndex: '1',
                        backgroundColor: 'rgba(236, 236, 237, 0.8)',
                    }}>
                    <Button id="add-toast" appearance="secondary" onClick={addBread}>
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                            <span role="img">🍞</span>
                            <span>Add bread</span>
                        </div>
                    </Button>
                    <Toaster position="top-right">
                        {bread.map((toast: any) => (
                            <Toast id={toast.id} appearance={toast.appearance}>
                                <p>{toast.text}</p>
                            </Toast>
                        ))}
                    </Toaster>
                </div>
            );
        },
    },
];
