import React from 'react';
import {Resizable} from 're-resizable';
import {HandleIcon} from './HandleIcon';
import './ResizeHandle.scss';

interface ResizeHandleProps {
    children: React.ReactNode;
    minWidth?: number;
}

const Handle = (props) => {
    return (
        <div className="cmds-docs-resize-handle__handle">
            <div>
                <HandleIcon />
            </div>
        </div>
    )
}

const ResizeHandle = ({children, minWidth = 350}: ResizeHandleProps) => {
    return (
        <div className="cmds-docs-resize-handle">
            <Resizable
                handleComponent={{
                    right: <Handle />,
                }}
                style={{backgroundColor: '#fff', left: 0, top: 0}}
                bounds="parent"
                minHeight="100%"
                maxWidth="100%"
                minWidth={minWidth}
                enable={{
                    top: false,
                    right: true,
                    left: true,
                    bottom: false,
                }}
                defaultSize={{
                    width: '100%',
                    height: '100%',
                }}>
                    {children}
            </Resizable>
        </div>
    )
}

export {ResizeHandle};