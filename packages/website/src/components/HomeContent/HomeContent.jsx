import React from 'react';

const HomeContent = () => {
    return (
        <div className="doc-o-content">
            <div className="doc-o-container doc-o-paragraph">
                <h1 className="doc-h1">CMDS</h1>
                <p>
                    <strong>CMDS</strong> stands for the Campaign Monitor Design System, built with 💙.
                    CMDS is also the name of the Campaign Monitor component library.
                </p>

                <h2 className="doc-h2">Getting Started</h2>
                <p>
                    To learn how to get CMDS into your projects, check out the{' '}
                    <a href="https://git.campmon.com/CMDS/cmds"
                        target="_blank">
                        instructions here
                    </a>.
                </p>
                <p>
                    To start with the CMDS blueprint (includes recommended build tooling for a modern web app), check out the{' '}
                    <a href="https://git.campmon.com/CMDS/cm-tools/tree/master/packages/blueprint-react-app"
                        target="_blank">
                        instructions here
                    </a>.
                </p>

                <h2 className="doc-h2">Getting involved</h2>
                <p>
                    We welcome issue and code contributions. Please start by joining our Slack channel{', '}
                    <strong>
                        #ui-cm
                    </strong>, and contributing on the <a href="https://git.campmon.com/CMDS/cmds"
                        target="_blank">internal Github repository</a>.
                </p>
            </div>
        </div>
    );
};

export {HomeContent};
