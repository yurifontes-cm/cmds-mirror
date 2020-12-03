import React, {useState, Fragment} from 'react';
import {Select} from '@cmds/select';
import {StatusBar} from '../src/StatusBar';

const MyWorkingComponent = () => {
    const [statusVal, setStatusVal] = useState('1');
    return (
        <Fragment>
            <div style={{marginBottom: '20', width: '100'}}>
                <Select id="status-bar" label="Status" onChange={(e) => setStatusVal(e.currentTarget.value)}>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                </Select>
            </div>
            <StatusBar level={parseInt(statusVal)} />
        </Fragment>
    );
};

const InteractiveExample = ({controlState: exampleState}) => {
    return (
        <StatusBar {...{level: exampleState.level}} />
    )
}

const controls = [
    {
        name: 'Level',
        id: 'level',
        type: 'union',
        values: [
            {
                name: '1',
                id: '1',
            },
            {
                name: '2',
                id: '2',
            },
            {
                name: '3',
                id: '3',
            },
        ],
    },
];

const controlSetup = {
    controls,
    defaultState: {
        level: '1',
    }
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
        controlSetup,
    },
    {
        name: 'Default',
        component: MyWorkingComponent,
    },
];

export {examples};
