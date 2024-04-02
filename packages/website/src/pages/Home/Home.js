import React, {useEffect} from 'react';

import './Home.css';

const Home = () => {
    useEffect(() => {
        document.title = 'CMDS Website';
    }, []);

    return (
        <div className="cmds-docs-home">
            <h1 className="cmds-docs-home__title">
                {/* A foundation for teams to <span className="cmds-docs-home__title-highlight">create</span> cohesive experiences */}
                A foundation for building high quality, cohesive experiences.
            </h1>
            <div className="cmds-docs-typography cmds-docs-styled-links">
                <p>Where to from here?</p>
                <ul>
                    <li>Press <kbd>Cmd + K</kbd> or <kbd>Ctrl + K</kbd> to use global search</li>
                    {!IS_PUBLIC ? <li><a href="https://git.campmon.com/CMDS/cmds/issues/new">Submit an issue</a> in our repo</li> : null}
                    <li><a href="https://campaignmonitor.slack.com/archives/C8T77GM0T">Ask a question</a> in <mark>#cm-ui</mark></li>
                </ul>
            </div>
        </div>
    );
};

export {Home};
