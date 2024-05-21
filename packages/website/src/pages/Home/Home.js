import React, {useEffect} from 'react';

import './Home.css';

const Home = () => {
    useEffect(() => {
        document.title = 'CMDS Website';
    }, []);

    return (
        <div className="cmds-docs-home">
            <h1 className="cmds-docs-home__title">
                A foundation for building high quality, cohesive experiences.
            </h1>
            <div className="cmds-docs-typography cmds-docs-styled-links">
                <p>Where to from here?</p>
                <ul>
                    <li>Press <kbd>Cmd + K</kbd> or <kbd>Ctrl + K</kbd> to use global search</li>
                    {!IS_PUBLIC ? <li><a href="https://git.campmon.com/CMDS/cmds/issues/new">Submit an issue</a> in our repo</li> : null}
                    <li>{!IS_PUBLIC ? <a href="https://campaignmonitor.slack.com/archives/C8T77GM0T">Ask a question</a> : 'Ask a question'} in <mark>#cm-ui</mark></li>
                </ul>
                <div className="cmds-docs-home__cta">
                    <a className="cmds-docs-home__cta-button" href={IS_PUBLIC ? '/frontend/#/overview/getstarted' : '/#/overview/getstarted'}>Get started</a>
                </div>
            </div>
        </div>
    );
};

export {Home};
