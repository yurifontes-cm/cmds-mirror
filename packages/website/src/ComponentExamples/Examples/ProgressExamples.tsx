import React, {Component} from 'react';
import {Box} from '@cmds/box';
import {Lozenge} from '@cmds/lozenge';
import {Button} from '@cmds/button';
import {Toggle} from '@cmds/toggle';
import {Choice} from '@cmds/choice';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

import {Progress} from '@cmds/progress';
import {AddIcon, RemoveIcon} from '@cmds/icon';

interface ProgressExampleConfigState {
    appearance: 'line' | 'line-top';
    color: 'green' | 'yellow';
    hasText: boolean;
    percent: number;
    currentStep: number;
    totalStep?: number;
    [stateKey: string]: boolean | string | number;
}

enum ProgressAppearanceKeys {
    line = 'line',
    lineTop = 'line-top',
}

enum ProgressColorKeys {
    green = 'green',
    yellow = 'yellow',
}

enum ProgressAttributesKeys {
    hasText = 'hasText',
}

class ProgressExampleConfig extends Component<{}, ProgressExampleConfigState> {
    constructor(props) {
        super(props);

        this.state = {
            appearance: ProgressAppearanceKeys.line,
            color: ProgressColorKeys.green,
            hasText: true,
            percent: 50.1,
            currentStep: 3,
            totalStep: 6,
        }
    }

    setAppearanceChoice = (choiceKey: string) => () => {
        this.setState(() => {
            const {appearance} = this.state;

            return {
                appearance: choiceKey
            }
        });
    }

    setColorChoice = (choiceKey: string) => () => {
        this.setState(() => {
            const {color} = this.state;

            return {
                color: choiceKey
            }
        });
    }

    updateStep = progress => {
        const {currentStep, totalStep} = this.state;

        if (progress) {
            if (currentStep < totalStep) {
                this.setState(state => ({currentStep: state.currentStep + 1}));
            }
        } else if (currentStep > 0) {
            this.setState(state => ({currentStep: state.currentStep - 1}));
        }
    };

    updateProgress = progress => {
        const {percent} = this.state;

        if (progress) {
            if (percent < 100) {
                this.setState(state => ({percent: state.percent + 16.7}));
            }
        } else if (percent > 0.5) {
            this.setState(state => ({percent: state.percent - 16.7}));
        }

        this.updateStep(progress);
    };

    toggleChoice = (stateKey: string) => () => {
        this.setState((currentState) => {
            const currentValue = currentState[stateKey];

            return {
                [stateKey]: !currentValue,
            }
        });
    }

    render() {
        const {
            appearance,
            color,
            hasText,
            percent,
            currentStep,
            totalStep,
        } = this.state;

        const progressText = `You have completed ${currentStep} of ${totalStep} actions`;

        return (
            <div className="doc-example-config">
                <Spacing childrenSize="large">
                    <Box appearance="dark">
                        <Spacing insideSize="base">
                            <Spacing outsideSize="base">
                                <h3 className="cmds-font-size--large">Component preview configuration</h3>
                            </Spacing>
                            <div className="cmds-grid cmds-grid--gutter-h-5x-large">
                                <div className="cmds-grid__item cmds-grid-2">
                                    <Spacing outsideSize="small">
                                        <h4 className="cmds-font-size--base">Appearance</h4>
                                    </Spacing>
                                    <Choice
                                        checked={appearance === ProgressAppearanceKeys.line}
                                        type="radio"
                                        name="interactive-progress-appearance"
                                        label="Line"
                                        id="line"
                                        onChange={this.setAppearanceChoice(ProgressAppearanceKeys.line)}
                                    />
                                    <Choice
                                        checked={appearance === ProgressAppearanceKeys.lineTop}
                                        type="radio"
                                        name="interactive-progress-appearance"
                                        label="Line top"
                                        id="line-top"
                                        onChange={this.setAppearanceChoice(ProgressAppearanceKeys.lineTop)}
                                    />
                                </div>
                                <div className="cmds-grid__item cmds-grid-2">
                                    <Spacing outsideSize="small">
                                        <h4 className="cmds-font-size--base">Color</h4>
                                    </Spacing>
                                    <Choice
                                        checked={color === ProgressColorKeys.green}
                                        type="radio"
                                        name="interactive-progress-color"
                                        label="Green"
                                        id="green"
                                        onChange={this.setColorChoice(ProgressColorKeys.green)}
                                    />
                                    <Choice
                                        checked={color === ProgressColorKeys.yellow}
                                        type="radio"
                                        name="interactive-progress-color"
                                        label="Yellow"
                                        id="yellow"
                                        onChange={this.setColorChoice(ProgressColorKeys.yellow)}
                                    />
                                </div>
                                <div className="cmds-grid__item cmds-grid-2">
                                    <Spacing outsideSize="small">
                                        <h4 className="cmds-font-size--base">Attributes</h4>
                                    </Spacing>
                                    <Choice
                                        disabled={appearance === ProgressAppearanceKeys.lineTop}
                                        checked={hasText && appearance === ProgressAppearanceKeys.line}
                                        type="checkbox"
                                        name="interactive-progress-attribute"
                                        label="Has text"
                                        id="has-text"
                                        onChange={this.toggleChoice(ProgressAttributesKeys.hasText)}
                                    />
                                </div>
                            </div>
                            <Divider spacing="base" />
                            <div className="cmds-g-layout-grouping">
                                <Button
                                    appearance="secondary"
                                    size="small"
                                    onClick={() => this.updateProgress(false)}
                                >
                                    <div className="cmds-g-layout-vertical-center cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                        <RemoveIcon size="8" />
                                        <span>Decrement</span>
                                    </div>
                                </Button>
                                <Button
                                    appearance="secondary"
                                    size="small"
                                    onClick={() => this.updateProgress(true)}
                                >
                                    <div className="cmds-g-layout-vertical-center cmds-g-layout-grouping cmds-g-layout-grouping--tiny">
                                        <AddIcon size="8" />
                                        <span>Increment</span>
                                    </div>
                                </Button>
                            </div>
                            <Divider spacing="base" />
                            <div className="doc-component-preview doc-component-preview--no-border">
                                <div className="doc-component-preview__label">
                                    <Lozenge>Preview</Lozenge>
                                </div>
                                <Progress
                                    appearance={appearance}
                                    color={color}
                                    percent={percent}
                                    stepMax={totalStep}
                                    stepNow={currentStep}
                                >
                                    {(hasText && appearance === ProgressAppearanceKeys.line) && progressText}
                                </Progress>
                                {appearance === ProgressAppearanceKeys.lineTop && (
                                    <div>(component should now be visible as a line at the top of the screen)</div>
                                )}
                            </div>
                        </Spacing>
                    </Box>
                </Spacing>
            </div>
        )
    }
}

const ProgressExamples = () => (
    <React.Fragment>
        <Spacing outsideSize="large">
            <ProgressExampleConfig />
        </Spacing>
        <h3 className="doc-h3">Code sample</h3>
        <Codeblock>
{`<Progress percent={completedActions / totalActions * 100}>
    You have completed {completedActions} of {totalActions} actions
</Progress>


<Progress appearance="line-top"
    percent={completedActions / totalActions * 100}
    stepMax={totalActions}
    stepNow={currentAction}
/>`}
        </Codeblock>
    </React.Fragment>
);

export {ProgressExamples};
