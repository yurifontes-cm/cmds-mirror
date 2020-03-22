import React from 'react';
import {ThemeSwitcher} from '@cmds/theme-switcher';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

const ThemeSwitcherExamples = () => (
    <React.Fragment>
        <Spacing childrenSize="base">
            <h3 className="doc-h3">Default example</h3>
            <ThemeSwitcher />
            <Codeblock>
                {`<ThemeSwitcher>
                    <Input id="some-input" />
                 </ThemeSwitcher>`
                }
            </Codeblock>
        </Spacing>
    </React.Fragment>
);

export {ThemeSwitcherExamples};
