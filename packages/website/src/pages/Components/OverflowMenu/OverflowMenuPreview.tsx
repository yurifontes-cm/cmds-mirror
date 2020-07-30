import React, {Component} from 'react';
import {OverflowMenu, OverflowMenuItem} from '@cmds/overflow-menu';
import {Button} from '@cmds/button';
import {OverflowIcon} from '@cmds/icon';

class StateContainer extends React.PureComponent<any, any> {
    constructor(props: any) {
        super(props);
        this.state = {
            isActive: true
        };
    }

    render() {
        const {children} = this.props;
        const {isActive} = this.state;
        const render = children as Function;

        return render({
            isActive,
        });
    }
}

const OverflowMenuPreview = () => (
    <React.Fragment>
        <div style={{height: '12rem', paddingLeft: '15rem'}}>
            <StateContainer>
                {({isActive}: any) => {
                    return (
                        <OverflowMenu id="campaigns" isActive={true}>
                            <OverflowMenuItem id="1" onClick={() => console.log('Duplicate')}>Duplicate</OverflowMenuItem>
                            <OverflowMenuItem id="2" onClick={() => console.log('Run a design and spam test')}>Run a design and spam test</OverflowMenuItem>
                            <OverflowMenuItem id="3"
                                isDestructiveAction={true}
                                onClick={() => console.log('Delete!')}
                            >
                                Delete
                            </OverflowMenuItem>
                        </OverflowMenu>
                    )
                }}
            </StateContainer>
        </div>
    </React.Fragment>
);

export {OverflowMenuPreview};
