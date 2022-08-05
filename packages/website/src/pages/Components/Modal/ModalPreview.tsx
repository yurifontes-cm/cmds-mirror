import React, {useEffect, useState} from 'react';
import {Button} from '@cmds/button';
import {Dialog} from '@cmds/dialog';
import {Spacing} from '@cmds/spacing';

const ModalPreview = () => (
    <React.Fragment>
        <div
            className="cmds-dialog__inner-wrapper"
            style={{margin: '0 auto', width: 'min(100%, 666px)', position: 'static'}}>
            <div className="cmds-dialog__inner">
                <div className="cmds-dialog__content">
                    <Spacing inside="medium" horizontal="large">
                        <Spacing below="medium" top="small">
                            <h3 style={{fontSize: '28px', fontWeight: 500}}>Are you sure you want to skip?</h3>
                        </Spacing>
                        <Spacing below="tiny">
                            <p>
                                Completing these actions will help you to get a good start, and get the most out of
                                Campaign Monitor.
                            </p>
                        </Spacing>
                    </Spacing>
                </div>
                <div className="cmds-dialog__footer">
                    <Spacing horizontal="small" bottom="base">
                        <div className="cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                            <Spacing right="small">
                                <Button appearance="flat-primary" id="example-modal-action-1" onClick={() => {}}>
                                    Skip
                                </Button>
                            </Spacing>
                            <Button id="example-modal-action-2" appearance="link" onClick={() => {}}>
                                No, cancel
                            </Button>
                        </div>
                    </Spacing>
                </div>
            </div>
        </div>
    </React.Fragment>
);

export {ModalPreview};
