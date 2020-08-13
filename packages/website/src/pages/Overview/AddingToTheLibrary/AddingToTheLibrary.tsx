import React, {useEffect} from 'react';
import {PageHeading} from '../../../components/PageHeading';
import {Spacing} from '@cmds/spacing';

const AddingToTheLibrary = () => {
    useEffect(() => {
        document.title = 'CMDS Website | Adding to the library';
    }, []);

    return (
        <div className="">
            <PageHeading
                title="Adding to the library"
                introduction="In order to add a component to the library, we need to understand the problem it solves, its constraints, and where we should use it."
            />

            <Spacing top="medium" bottom="medium">
                <Spacing below="small">
                    <h2 className="cmds-docs-heading-size-large">Stage 1: Proposal</h2>
                </Spacing>

                <Spacing between="small">
                    <p style={{maxWidth: '736px'}}>
                        At this point, there might be a design that has something that looks like it might get used a
                        lot, this is great but we’re not yet in a stage where we can abstract and understand the
                        requirements easily. We don’t want to be too hasty here and actually cause overhead to the UI
                        design and build, so at this stage we want that component to be built where it’s needed first so
                        we can learn from it, observe, and understand the requirements better. It exits Stage 1 when a
                        team builds it into a feature, and we have enough evidence around how it’d be used and how the
                        designers intend to use it in the future.
                    </p>
                </Spacing>
            </Spacing>

            <Spacing top="medium" bottom="medium">
                <Spacing below="small">
                    <h2 className="cmds-docs-heading-size-large">Stage 2: Proof of concept</h2>
                </Spacing>

                <Spacing between="small">
                    <p style={{maxWidth: '736px'}}>
                        Proof of concepts are built, the proposed components are built where they’re needed, and so now
                        we start to better understand how they fit in with an app. We try to build out a generalized
                        abstraction here, maybe in a prototype repository as a second POC. The main proof of concept
                        here would be going through a team’s bug bash, getting adequately tested and proven out. It
                        exists stage 2 when it has gone through a bug bash, an implementation of this exists in
                        production and used by our customers, and we are seeing a second version appearing in another
                        design.
                    </p>
                </Spacing>
            </Spacing>

            <Spacing top="medium" bottom="medium">
                <Spacing below="small">
                    <h2 className="cmds-docs-heading-size-large">Stage 3: Sponsor, build, release</h2>
                </Spacing>

                <Spacing between="small">
                    <p style={{maxWidth: '736px'}}>
                        The UI team has chosen a sponsor for that component, can easily write up a list of criteria for
                        the different needs of this component and starts to build out a more mature generalized
                        abstraction. It exits this stage after the component has gone through team review, discussion,
                        and any necessary design review.
                    </p>
                </Spacing>
            </Spacing>
        </div>
    );
};

export {AddingToTheLibrary};
