import React, {useEffect} from 'react';
// import {Highlight} from './../Highlight';
// import {WalkthroughIntroduction} from './../WalkthroughIntroduction';
import {Spacing} from '@cmds/spacing';

import proxylogin from './proxy-login.png';
import proxydeploy from './proxy-deploy.png';
import proxypreview from './proxy-preview.png';
import proxystatic from './proxy-static.png';
import campaignflowstep1ui from './campaignflowstep1ui.png';
import campaignflowstep1code from './campaignflowstep1code.png';
import cacheoff from './cacheoff.png';
import consolelog from './consolelog.png';
import yarnrunwatch from './yarnrunwatch.png';
import {PageHeading} from '../../../components/PageHeading';
import {Highlight} from '../../../components/Highlight';
import {Link} from 'react-router-dom';
import {WalkthroughNavigation} from '../../../components/WalkthroughNavigation';

const LocalProxy = () => {
    useEffect(() => {
        document.title = `CMDS Website | Set up local proxy`;
    }, []);

    return (
        <div className="cmds-docs-styled-links cmds-docs-responsive-images">
            <PageHeading
                title="Set up local proxy"
                introduction="The local proxy is ideal for testing UI changes without the need for a local back-end, it allows us to
                use another environment as our backend while testing our local CSS/JS/HTML changes. In this section,
                we'll get started using the proxy to test the front-end."
            />

            <div className="cmds-docs-constrained-column cmds-docs-walkthrough-images">
                <p>
                    You'll first need to visit the{' '}
                    <a href="https://git.campmon.com/Engineering/localdev-tools/tree/master/proxy">
                        localdev-tools proxy
                    </a>{' '}
                    repo, and clone it. Once you've cloned it use the following instructions:
                </p>

                <Spacing top="medium" bottom="small">
                    <h3 className="cmds-docs-heading-size-large">Step 1: Install and run the proxy server</h3>
                </Spacing>
                <Spacing>
                    <p>
                        Make sure you are in the <Highlight>/localdev-tools/proxy</Highlight> directory. Type{' '}
                        <Highlight>yarn</Highlight> and wait until it has installed its dependencies. Type{' '}
                        <Highlight>yarn run proxy</Highlight>. The proxy server will open on this screen:
                    </p>
                    <Spacing top="small" bottom="base">
                        <img className="c-walkthrough-image" src={proxypreview} alt="Proxy screen" />
                    </Spacing>

                    <Spacing top="large" bottom="small">
                        <p>Look for the Static Asset debugging switch and ensure it's switched to 'On'.</p>
                    </Spacing>
                    <Spacing>
                        <img className="c-walkthrough-image" src={proxystatic} alt="static assets debugging switch" />
                    </Spacing>
                    <Spacing top="large" bottom="small">
                        <p>
                            Choose <Highlight>deploycreatesend.com</Highlight> from the environment presets, this will
                            make deploy your your back-end.
                        </p>
                    </Spacing>

                    <Spacing>
                        <img className="c-walkthrough-image" src={proxydeploy} alt="proxy preset deploy" />
                    </Spacing>
                    <Spacing top="large" bottom="small">
                        <p>Login via the button at the top. This will get you into the monolith under the proxy.</p>
                    </Spacing>
                    <Spacing>
                        <img className="c-walkthrough-image" src={proxylogin} alt="login to the proxy server" />
                    </Spacing>
                </Spacing>

                <Spacing top="large" bottom="small">
                    <h3 className="cmds-docs-heading-size-large">Step 2: Testing your changes through the proxy</h3>
                </Spacing>

                <Spacing>
                    <p>
                        To watch for changes and trigger a build, we'll pick an app to watch - make a minor change and
                        check if that change is coming through. To do this we assume you've done the previous step{' '}
                        <Link to="/walkthrough/install-monolith-frontend">Set up monolith front-end</Link>
                    </p>
                    <p>We will use the Campaign Flow step 1 for our test.</p>
                    <Spacing bottom="large">
                        <img className="c-walkthrough-image" src={campaignflowstep1ui} alt="campaign flow step 1" />
                    </Spacing>
                </Spacing>

                <Spacing>
                    <p>
                        Ensure you are in <Highlight>/createsend.com/app</Highlight>, then type{' '}
                        <Highlight>yarn run watch CampaignFlowStep1</Highlight>, this is case-sensitive. We'll go into
                        more detail around the bundle names in the next section.
                    </p>
                    <Spacing top="small" bottom="small">
                        <img className="c-walkthrough-image" src={yarnrunwatch} alt="Yarn run watch" />
                    </Spacing>
                    <p>
                        Find
                        <Highlight>campaignflowstep1.tsx</Highlight> in your IDE, open the file and add{' '}
                        <Highlight>console.log('it loaded')</Highlight> and hit save.
                    </p>
                    <Spacing top="small" bottom="small">
                        <img
                            className="c-walkthrough-image"
                            src={campaignflowstep1code}
                            alt="Code for campaign flow step 1"
                        />
                    </Spacing>
                    <p>
                        Visit the Campaign flow step 1 page at{' '}
                        <Highlight>*.createsend.com/campaign/create/new</Highlight> in your browser
                    </p>
                    <p>
                        Open your browser devtools. Refresh the page. You should see <Highlight>it loaded</Highlight> in
                        your console
                    </p>
                    <Spacing top="small" bottom="small">
                        <img className="c-walkthrough-image" src={consolelog} alt="Console log - it loaded!" />
                    </Spacing>

                    <Spacing top="large" bottom="small">
                        <h3 className="cmds-docs-heading-size-large">Troubleshooting</h3>
                    </Spacing>
                    <p>
                        If you're having trouble seeing the change, it may be because you need to{' '}
                        <Highlight>Disable cache</Highlight> in dev tools.
                    </p>
                    <Spacing top="small" bottom="small">
                        <img className="c-walkthrough-image" src={cacheoff} alt="Disable cache" />
                    </Spacing>
                </Spacing>

                <WalkthroughNavigation
                    fromTitle="Set up front-end"
                    from="/overview/setup-frontend"
                    toTitle="Create monolith app"
                    to="/overview/create-monolith-app"
                />
            </div>
        </div>
    );
};

export {LocalProxy};
