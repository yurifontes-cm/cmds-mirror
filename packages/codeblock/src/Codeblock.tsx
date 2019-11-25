import React, {PureComponent} from 'react';
import classNames from 'classnames';
import './Codeblock.scss';
import './prismjs-vs.scss';

import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';

interface CodeblockProps {
    /**
     * Child elements.
     */
    children: React.ReactNode;
    /**
     * The language in which the code is written.
     */
    language?: 'html' | 'css' | 'js';
}

class Codeblock extends PureComponent<CodeblockProps> {

    render() {
        const {children, language = 'js'} = this.props;

        const prismHTML = {
            __html: Prism.highlight(children as string, Prism.languages.jsx, language),
        };

        return (
            <div
                className={classNames({
                    [`cmds-codeblock`]: true,
                })}>
                <pre
                    className={classNames({
                        [`language-${language}`]: language,
                    })}>
                    <code
                        className={classNames({
                            [`language-${language}`]: language,
                        })}
                        dangerouslySetInnerHTML={prismHTML}
                    />
                </pre>
            </div>
        )
    }
};

export {Codeblock};
