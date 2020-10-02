import React, {useEffect} from 'react';
import {Spacing} from '@cmds/spacing';
import {Codeblock} from '@cmds/codeblock';

import yarnruncreateAppType from './yarnruncreate-apptype.png';
import yarnruncreateContext from './yarnruncreate-context.png';
import yarnruncreateFeedback from './yarnruncreate-feedback.png';
import yarnruncreateName from './yarnruncreate-name.png';
import createdapp from './created-app.png';
import {PageHeading} from '../../../components/PageHeading';
import {Highlight} from '../../../components/Highlight';
import {Link} from 'react-router-dom';
import {WalkthroughNavigation} from '../../../components/WalkthroughNavigation';
import {CodeSample} from '../../../components/CodeSample';

const CreateMonolithApp = () => {
    useEffect(() => {
        document.title = `CMDS Website | Create a monolith app`;
    }, []);

    return (
        <div className="cmds-docs-styled-links cmds-docs-responsive-images">
            <PageHeading
                title="Create a monolith app"
                introduction="This section will walk you through a quick setup tool which will get you up and running with a React app
                in our monolith."
            />

            <div className="cmds-docs-constrained-column">
                <div className="cmds-docs-typography cmds-docs-walkthrough-images">
                    <p>
                        The tool to create a React application will create a number of relevant project files and create
                        an entry in our build manifest files:
                    </p>
                    <p>
                        <Highlight>webpack.builds.js</Highlight> - what our front-end build uses to locate the bundle.
                        The key that is added here will be used for your <Highlight>yarn run watch</Highlight> command.
                    </p>
                    <p>
                        For example: <Highlight>yarn run watch CampaignFlowStep1</Highlight> refers to a key in the
                        <Highlight>webpack.builds.js</Highlight> configuration, it will then look that up run its watch
                        against files relating to that bundle.
                    </p>
                    <p>
                        <Highlight>Scriptset.xml</Highlight> - what the C# uses for its{' '}
                        <Highlight>GenerateScriptSet</Highlight> method for including a bundle on a{' '}
                        <Highlight>.cshtml</Highlight> page.
                    </p>
                    <p>
                        For example:{' '}
                        <Highlight>@DataFactory.JavascriptSets.GenerateScriptSet("CampaignFlowStep1")</Highlight> can be
                        found on the page that uses that bundle.
                    </p>

                    <Spacing top="large" bottom="small">
                        <h3 className="cmds-docs-heading-size-large">Step 1: Run the scaffold tool</h3>
                    </Spacing>

                    <p>
                        Ensure you are in the correct directory <Highlight>/createsend.com/app</Highlight> and that you
                        have performed the previous setup steps. Also check you're not on the master branch, because
                        that would be embarassing.
                    </p>
                    <p>
                        Type <Highlight>yarn run create</Highlight> to get started. This will ask you a series of
                        questions.
                    </p>
                    <Spacing top="small">
                        <img className="c-walkthrough-image" src={yarnruncreateName} alt="Name your bundle" />
                    </Spacing>
                    <p>
                        Name your bundle <Highlight>Testymctest</Highlight>, you will be prompted with some options,
                        choose <Highlight>React single page app with hooks</Highlight> this is our recommended
                        boilerplate setup.
                    </p>
                    <Spacing top="small" bottom="small">
                        <img className="c-walkthrough-image" src={yarnruncreateAppType} alt="Choose your app type" />
                    </Spacing>

                    <p>
                        Next, you'll be prompted with what context area this code belongs to. We will choose{' '}
                        <Highlight>global</Highlight>, which is designed for code that crosses context areas.
                    </p>

                    <Spacing vertical="small">
                        <img className="c-walkthrough-image" src={yarnruncreateContext} alt="Choose your app context" />
                    </Spacing>

                    <p>
                        You'll now get feedback around what was created and where, and information you will need to
                        include the bundle on a <Highlight>.cshtml page</Highlight>, as well as what commands you can
                        use to watch/run the bundle.
                    </p>

                    <Spacing vertical="small">
                        <img
                            className="c-walkthrough-image"
                            src={yarnruncreateFeedback}
                            alt="Feedback on what was created and how to include"
                        />
                    </Spacing>

                    <Spacing top="large" bottom="small">
                        <h3 className="cmds-docs-heading-size-large">Step 2: Verify it worked</h3>
                    </Spacing>

                    <p>
                        To immediately explore the React project (without any back-end setup), you can now type{' '}
                        <Highlight>yarn run devserver Testymctest</Highlight> and it will open the front-end only
                        version of the project in the browser.
                    </p>

                    <Spacing bottom="medium">
                        <img className="c-walkthrough-image" src={createdapp} alt="Created react app" />
                    </Spacing>

                    <p>
                        Find the code related to the project based on the file outputs you saw, make a change, and watch
                        for the change in the browser.
                    </p>

                    <Spacing top="large" bottom="small">
                        <h3 className="cmds-docs-heading-size-large">Step 3: Including files in your page</h3>
                    </Spacing>

                    <p>
                        To include in your <Highlight>.cshtml</Highlight> there are three things you need to make sure
                        are there. The <Highlight>.cshtml</Highlight> template, the <Highlight>CSS</Highlight> file, and
                        the
                        <Highlight>Javascript</Highlight> bundle.
                    </p>

                    <Spacing bottom="small" top="medium">
                        <p>Set the template via the Layout</p>
                    </Spacing>
                    <Spacing bottom="large">
                        <CodeSample>
                            {` @{
    Layout = "~/Views/Shared/_CMDSLayout.cshtml";
    ViewBag.FullWidth = true;
 }`}
                        </CodeSample>
                    </Spacing>
                    <Spacing bottom="small">
                        <p>Include the css file in the headContent</p>
                    </Spacing>
                    <Spacing bottom="large">
                        <CodeSample>
                            {`@section headContent
{
    @DataFactory.JavascriptSets.GenerateSingleStylesheet("global/testymctest/testymctest", "screen,projection", useAppPath: true)
}
`}
                        </CodeSample>
                    </Spacing>

                    <Spacing bottom="small">
                        <p>Include the Javascript bundle in the scripts</p>
                    </Spacing>
                    <Spacing bottom="large">
                        <CodeSample>
                            {`@section scripts
{
    @DataFactory.JavascriptSets.GenerateScriptSet("Testymctest")
}`}
                        </CodeSample>
                    </Spacing>
                </div>
                <WalkthroughNavigation
                    fromTitle="Set up local proxy"
                    from="/overview/local-proxy"
                    toTitle="Hooks in practice"
                    to="/overview/hooks-in-practice"
                />
            </div>
        </div>
    );
};

export {CreateMonolithApp};
