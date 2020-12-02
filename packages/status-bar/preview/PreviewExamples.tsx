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
        <div>w</div>
    )
}

const examples = [
    {
        name: 'Interactive',
        component: InteractiveExample,
        category: 'Interactive',
    },
    {
        name: 'Default',
        component: MyWorkingComponent,
    },
];

export {examples};
