import React, {Component} from 'react';
import {StatusBar} from '@cmds/status-bar';

class StatusBarExample extends Component {


    render() {
        return (
            <div className="cmds-g-layout-grouping" style={{alignItems: 'start', width: '300px'}}>
                <StatusBar level={1} />
            </div>
        );
    }
}

const StatusBarPreview = () => <StatusBarExample />;

export {StatusBarPreview};
