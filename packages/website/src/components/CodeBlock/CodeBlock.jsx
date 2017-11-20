import PropTypes from 'prop-types';
import React from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/themes/prism-tomorrow.css';

const CodeBlock = ({
    children,
    isFullWidth = false,
    isSourceCode = false,
    language = 'html',
}) => {
    const classLang = `language-{language}`;

    return (
        <div>
            <pre>
                <code
                    dangerouslySetInnerHTML={{
                        __html: Prism.highlight(children, Prism.languages.jsx),
                    }}
                />
            </pre>
        </div>
    );
};

CodeBlock.propTypes = {
    /**
     * Child elements.
     */
    children: PropTypes.string.isRequired,
};

export { CodeBlock };
