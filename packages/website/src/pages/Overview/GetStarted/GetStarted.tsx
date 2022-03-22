import React, {useEffect, useState} from 'react';
import './GetStarted.css';
import {Spacing} from '../../../components/Spacing';
import {PageHeading} from '../../../components/PageHeading';
import {ContentList} from '../../../components/ContentList';
import {Link} from 'react-router-dom';

// no op test build

const GetStarted = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Get started';
    }, []);

    return (
        <div className="cmds-docs-styled-links">
            <PageHeading
                title="Get started"
                introduction="In this guide, we will walk through the concepts of CMDS, building with React, and getting your front-end set up on the monolith.

"
            />
            <div className="cmds-docs-constrained-column">
                <Spacing between="48" top="32">
                    <Spacing between="24">
                        <h2 className="cmds-docs-heading-size-large">Setting up your front-end</h2>

                        <p>
                            If you've never set up the monolith front-end, this section will give you what you need to
                            get started. In this section we'll cover what you need to install to get your first build
                            running.
                        </p>

                        <ContentList
                            id="Setup"
                            items={[
                                <li>
                                    <Link to="/overview/setup-frontend">Set up monolith front-end</Link>
                                </li>,
                                <li>
                                    <Link to="/overview/local-proxy">Set up the local proxy</Link>
                                </li>,
                                <li>
                                    <Link to="/overview/create-monolith-app">Create a monolith app</Link>
                                </li>,
                            ]}
                        />
                    </Spacing>

                    <Spacing between="24">
                        <h2 className="cmds-docs-heading-size-large">Building your front-end</h2>

                        <p>For building Front-End at Campaign Monitor.</p>

                        <ContentList
                            id="Building"
                            items={[
                                <li>
                                    <Link to="/overview/hooks-in-practice">Hooks in practice</Link>
                                </li>,
                                <li>
                                    <a href="https://cssguide.campmon.com/#/specificity/reusable-component">
                                        CSS Reusable components
                                    </a>
                                </li>,
                            ]}
                        />
                    </Spacing>
                </Spacing>
            </div>
        </div>
    );
};

export {GetStarted};
