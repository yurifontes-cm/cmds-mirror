import React, {Component} from 'react';
import {Tooltip} from '@cmds/tooltip';
import {Button} from '@cmds/button';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const tooltipExample = {
    backgroundColor: '#fafafb',
    border: '1px solid #8e9aad',
    borderRadius: '3px',
    margin: '3rem',
    padding: '4rem',
    textAlign: 'center',
    width: '25rem',
};

class TooltipContainer extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isActive: false,
        };
    }

    onClick = () => {
        this.setState((state, props) => ({isActive: !state.isActive}));
    };

    render() {
        const {children: render} = this.props;
        const {isActive} = this.state;

        return render({
            isActive,
            onClick: this.onClick,
        });
    }
}

/* eslint-disable max-len */
const TooltipExamples = () => (
    <Spacing outsideSize="large">
        <Spacing childrenSize="large">
            <p>See props table for all available configurations.</p>
            <div className="cmds-grid" style={{textAlign: 'center'}}>
                <div className="cmds-grid-3">
                    <TooltipContainer>
                        {({isActive, onClick}) => (
                            <Spacing childrenSize="small">
                                <Tooltip
                                    cssControlled={false}
                                    id="toggle-bottom-center"
                                    isActive={isActive}
                                    isInline={false}>
                                    <Button onClick={onClick}>Click me</Button>
                                    <span>
                                        Tooltip content should only be about one line in length. It should only contain
                                        text.
                                    </span>
                                </Tooltip>
                                <p className="doc-small-text">bottom-center (default) tooltip</p>
                            </Spacing>
                        )}
                    </TooltipContainer>
                </div>
                <div className="cmds-grid-3">
                    <TooltipContainer>
                        {({isActive, onClick}) => (
                            <Spacing childrenSize="small">
                                <Tooltip
                                    cssControlled={false}
                                    id="toggle-top-left"
                                    isActive={isActive}
                                    isInline={false}
                                    position="top-left">
                                    <Button onClick={onClick}>Click me</Button>
                                    <span>
                                        Tooltip content should only be about one line in length. It should only contain
                                        text.
                                    </span>
                                </Tooltip>
                                <p className="doc-small-text">top-left tooltip</p>
                            </Spacing>
                        )}
                    </TooltipContainer>
                </div>
                <div className="cmds-grid-3">
                    <TooltipContainer>
                        {({isActive, onClick}) => (
                            <Spacing childrenSize="small">
                                <Tooltip
                                    cssControlled={false}
                                    id="toggle-left-middle"
                                    isActive={isActive}
                                    isInline={false}
                                    position="left-middle">
                                    <Button onClick={onClick}>Click me</Button>
                                    <span>
                                        Tooltip content should only be about one line in length. It should only contain
                                        text.
                                    </span>
                                </Tooltip>
                                <p className="doc-small-text">left-middle tooltip</p>
                            </Spacing>
                        )}
                    </TooltipContainer>
                </div>
                <div className="cmds-grid-3">
                    <TooltipContainer>
                        {({isActive, onClick}) => (
                            <Spacing childrenSize="small">
                                <Tooltip
                                    cssControlled={false}
                                    id="toggle-right-middle"
                                    isActive={isActive}
                                    isInline={false}
                                    position="right-middle">
                                    <Button onClick={onClick}>Click me</Button>
                                    <span>
                                        Tooltip content should only be about one line in length. It should only contain
                                        text.
                                    </span>
                                </Tooltip>
                                <p className="doc-small-text">right-middle tooltip</p>
                            </Spacing>
                        )}
                    </TooltipContainer>
                </div>
            </div>
            <Codeblock>
                {`<Tooltip id="first-tooltip-example" isInline={false}>
    <p>Tooltip trigger text</p>
    <span>Tooltip text</span>
</Tooltip>

<Tooltip id="second-tooltip-example" isInline={false} position="top-left">
    <p>Tooltip trigger text</p>
    <span>Tooltip text</span>
</Tooltip>

<Tooltip id="third-tooltip-example" isInline={false} position="left-middle">
    <p>Tooltip trigger text</p>
    <span>Tooltip text</span>
</Tooltip>

<Tooltip id="fourth-tooltip-example" isInline={false} position="right-middle">
    <p>Tooltip trigger text</p>
    <span>Tooltip text</span>
</Tooltip>`}
            </Codeblock>
        </Spacing>
    </Spacing>
);

const TooltipInline = () => (
    <Spacing outsideSize="large">
        <h3 className="doc-h3">Inline (default)</h3>
        <Spacing childrenSize="base">
            <div className="cmds-grid">
                <p>
                    Hello, why not{' '}
                    <Tooltip id="inline-tip">
                        <strong>hover over this text</strong>
                        <div>💡 Tip: Don’t use a new line when inserting a tooltip you want to display inline.</div>
                    </Tooltip>
                    ?
                </p>
            </div>
            <Codeblock>
                {`<p>Hello, why not <Tooltip id="inline-tip">
    <strong>hover over this text</strong>
    <div>💡 Tip: Don’t use a new line when inserting a tooltip you want to display inline.</div>
</Tooltip>?</p>`}
            </Codeblock>
        </Spacing>
    </Spacing>
);

const TooltipVisible = () => (
    <React.Fragment>
        <h3 className="doc-h3">Always visible</h3>
        <Spacing childrenSize="base">
            <div className="cmds-grid">
                <Tooltip id="default-tip" cssControlled={false} isActive={true} position="right-middle">
                    <strong>Island in the Sun</strong>
                    <div>🏝 Tooltips should only contain text (and maybe emoji). 🏝</div>
                </Tooltip>
            </div>
            <Codeblock>
                {`<Tooltip
    id="default-tip"
    cssControlled={false}
    isActive={true}
    position="right-middle"
>
    <strong>Island in the Sun</strong>
    <div>Tooltip text</div>
</Tooltip>`}
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export const ToolTipExamples = () => (
    <React.Fragment>
        <TooltipExamples />
        <TooltipInline />
        <TooltipVisible />
    </React.Fragment>
);
