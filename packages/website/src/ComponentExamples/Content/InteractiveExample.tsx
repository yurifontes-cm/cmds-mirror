import React, {Component} from 'react';
import {Box} from '@cmds/box';
import {Lozenge} from '@cmds/lozenge';
import {Button} from '@cmds/button';
import {Choice} from '@cmds/choice';
import {Divider} from '@cmds/divider';
import {Spacing} from '@cmds/spacing';
import {Toggle} from '@cmds/toggle';
import {Codeblock} from '@cmds/codeblock';

class InteractiveExampleConfig extends Component {
    render() {

        return (
            <React.Fragment>
                <Spacing outsideSize="large">
                    <div className="doc-example-config">
                        <Spacing childrenSize="large">
                            <Box appearance="dark">
                                <Spacing insideSize="base">
                                    <Spacing outsideSize="base">
                                        <h3 className="cmds-font-size--large">Component preview configuration</h3>
                                    </Spacing>
                                    <Divider spacing="base" />
                                    <div className="doc-component-preview doc-component-preview--no-border">
                                        <div className="doc-component-preview__label">
                                            <Lozenge>Preview</Lozenge>
                                        </div>

                                    </div>
                                </Spacing>
                            </Box>
                        </Spacing>
                    </div>
                </Spacing>
                <h3 className="doc-h3">Code sample</h3>
                <Codeblock>
{``}
                </Codeblock>
            </React.Fragment>
        )
    }
}