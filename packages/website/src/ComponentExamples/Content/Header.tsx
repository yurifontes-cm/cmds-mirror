import React from 'react';
import {Spacing} from '@cmds/spacing';
import {Lozenge} from '@cmds/lozenge';
import {Feedback} from '~components/Feedback';
import {DescriptionPanel} from '~components/DescriptionPanel';
import {componentPreviewRegister} from '~examples/ComponentPreview';

const Header = ({name, folderName, version, status, description, shortdesc}) => {
    const ComponentPreview = componentPreviewRegister[name];

    return (
        <div className="doc-description">
            <Spacing below="xx-large">
                <Spacing between="base">
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--v-center cmds-grid--gutter-h">
                        <div className="cmds-grid__item">
                            <h1 className="doc-h1">{name}</h1>
                        </div>
                        <div className="cmds-grid__item cmds-grid--split">
                            <div className="cmds-grid cmds-grid--gutter-h-small">
                                <div className="cmds-grid__item">
                                    <a href={`https://git.campmon.com/CMDS/cmds/tree/master/packages/${folderName}`}>
                                        Source code
                                    </a>
                                </div>
                                <div className="cmds-grid__item">
                                    <Feedback componentName={folderName} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="cmds-grid cmds-grid--fluid cmds-grid--gutter-h-small cmds-grid--v-center">
                        <div className="cmds-grid__item">
                            <span className="c-component-version">v{version}</span>
                        </div>
                        <div className="cmds-grid__item">
                            <span className={`${'c-component-status c-component-status'}--${status}`}>
                                {status === 'under-review' ? 'Under review' : status}
                            </span>
                        </div>
                    </div>
                    <div className="doc-shortdesc">{shortdesc}</div>
                    {componentPreviewRegister[`${name}`] && (
                        <div className="doc-component-preview">
                            <div className="doc-component-preview__label">
                                <Lozenge>Preview</Lozenge>
                            </div>
                            <ComponentPreview />
                        </div>
                    )}
                </Spacing>
            </Spacing>
            {/* {description && (
                <Spacing below="large">
                    <DescriptionPanel source={`${description}`} />
                </Spacing>
            )} */}
        </div>
    );
};

export {Header};
