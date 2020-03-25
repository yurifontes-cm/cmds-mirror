import React from 'react';
import classNames from 'classnames';
import {Button} from '@cmds/button';

interface ModalDemoProps {
    appearance: string;
    size?: string;
    id?: string;
    width?: string;
    children?: React.ReactNode;
}

const ModalDemo = ({appearance, width = '666', id = 'demo', children}: ModalDemoProps) => {

    const modalClassList = classNames({
        'cmds-modal': true,
        [`cmds-modal--appearance-${appearance}`]: true,
        [`qa-modal-${id}`]: id,
    });

    const modalInnerClassList = classNames({
        'cmds-modal__inner': true,
        'is-active': true,
    });

    const modalContentClassList = classNames({
        'cmds-modal__content': true,
        'is-center': true,
    });

    const modalStyle = {
        width:  width + 'px',
    };

    return (
        <div className={modalClassList}>
            <div
                aria-modal="true"
                className={modalInnerClassList}
                role="dialog"
                style={modalStyle}>
                <div className="cmds-modal__inner-padding">
                    <div
                        className={modalContentClassList}
                        style={{
                            overflowY: 'initial',
                        }}>
                        <p>
                            Completing these actions will help you to get a good start, and get the most out of Campaign
                            Monitor.
                        </p>
                    </div>

                    <footer className="cmds-modal__footer">
                        <span className="cmds-modal__action">
                            <Button
                                appearance="primary"
                                id="amodal"
                                onClick={() => {}}>
                                Start
                            </Button>
                        </span>
                    </footer>
                </div>
            </div>
        </div>
    )
}

export {ModalDemo};