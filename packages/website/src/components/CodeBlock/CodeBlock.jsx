import PropTypes from 'prop-types';
import React from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/themes/prism-tomorrow.css';
import './CodeBlock.scss';

const CodeBlock = ({children}) => {
    return (
        <div>
            <h1>Source code</h1>
            <div className="c-codeblock">
                <pre>
                    <code
                        dangerouslySetInnerHTML={{
                            __html: Prism.highlight(children, Prism.languages.jsx),
                        }}
                    />
                </pre>
            </div>
        </div>
    );
};

CodeBlock.propTypes = {
    /**
     * Child elements.
     */
    children: PropTypes.string.isRequired,
};

export {CodeBlock};
