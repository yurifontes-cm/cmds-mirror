import React, {useState} from 'react';
import {Button} from '@cmds/button';
import {Meter} from '../src';
import '@cmds/button/dist/component.css';

const MyWorkingComponent = () => {
    const [meterLength, setMeterLength] = useState(50);
    const [meterColor, setMeterColor] = useState('#dcbd56');

    const handleClick = (length, color) => {
        setMeterLength(length);
        setMeterColor(color);
    };

    return (
        <div>
            <div style={{marginBottom: 50, display: 'flex'}}>
                <Button onClick={() => handleClick(0, '#dcbd56')} style={{margin: '0 10px'}} id="send-campaign">
                    0
                </Button>
                <Button onClick={() => handleClick(10, '#dcbd56')} style={{margin: '0 10px'}} id="send-campaign">
                    10
                </Button>
                <Button onClick={() => handleClick(27, '#cc0000')} style={{margin: '0 10px'}} id="send-campaign">
                    27
                </Button>
                <Button onClick={() => handleClick(40, '#cc0000')} style={{margin: '0 10px'}} id="send-campaign">
                    40
                </Button>
                <Button onClick={() => handleClick(50, '#dcbd56')} style={{margin: '0 10px'}} id="send-campaign">
                    50
                </Button>
                <Button onClick={() => handleClick(75, '#dcbd56')} style={{margin: '0 10px'}} id="send-campaign">
                    75
                </Button>
                <Button onClick={() => handleClick(93, '#dcbd56')} style={{margin: '0 10px'}} id="send-campaign">
                    93
                </Button>
                <Button onClick={() => handleClick(100, '#a6dc56')} style={{margin: '0 10px'}} id="send-campaign">
                    100
                </Button>
            </div>
            <Meter length={meterLength} color={meterColor} />
        </div>
    );
};

const examples = [
    {
        name: 'Default',
        category: 'Default',
        component: MyWorkingComponent,
    },
];

export {examples};
