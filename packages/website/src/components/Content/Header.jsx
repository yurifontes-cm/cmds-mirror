import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Feedback} from '~components/Feedback';
import {DescriptionPanel} from '~components/DescriptionPanel';

const Header = (data) => {
    return (
        <div className="doc-description">
            <Spacing outsideSize="xx-large">
                <Spacing childrenSize="base">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">
                                {data.name}
                            </h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <div className="cmds-grid cmds-grid--gutter-h-small">
                                <div className="cmds-grid__item">
                                    <a href={`https://git.campmon.com/CMDS/cmds/tree/master/packages/${data.folderName}`}>Source code</a>
                                </div>
                                <div className="cmds-grid__item">
                                    <Feedback componentName={data.folderName} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
                        <div className="cmds-grid__item">
                            <span className="c-component-version">v{data.version}</span>
                        </div>
                        <div className="cmds-grid__item">
                            <span className={`${'c-component-status c-component-status'}--${data.status}`}>{data.status === 'under-review' ? 'Under review' : data.status}</span>
                        </div>
                    </div>
                    <div className="doc-shortdesc">
                        {data.shortdesc}
                    </div>
                </Spacing>
            </Spacing>
            {data.description && (
                <Spacing outsideSize="large">
                    <DescriptionPanel source={`${data.description}`} />
                </Spacing>
            )}
        </div>
    );
};

export {Header};