import React from 'react';

const HomeContent = () => {
    return (
        <div className="doc-o-content">
            <div className="doc-o-container doc-o-paragraph">
                <h1 className="doc-h1">CMDS</h1>
                <p>
                    <strong>CMDS</strong> stands for Campaign Monitor Design Systems built with 💙. CMDS is also the name of Campaign
                    Monitor's React component library.
                </p>

                <h2 className="doc-h2">Getting Started</h2>
                <p>
                    To learn how to get CMDS into your projects, check out the{' '}
                    <a href="https://git.campmon.com/CMDS/cmds"
                        target="_blank">
                        instruction here
                    </a>.
                </p>
                <p>
                    To start with CMDS Blueprint, check out the{' '}
                    <a href="https://git.campmon.com/CMDS/blueprints/tree/master/packages/react-app"
                        target="_blank">
                        instruction here
                    </a>.
                </p>

                <h2 className="doc-h2">Getting involved</h2>
                <p>
                    We welcome issue and code contributions. Please start by joining our slack channel{' '}
                    <strong>
                        <em>#ui-cm</em>
                    </strong>
                </p>
            </div>
        </div>
    );
};

export {HomeContent};
