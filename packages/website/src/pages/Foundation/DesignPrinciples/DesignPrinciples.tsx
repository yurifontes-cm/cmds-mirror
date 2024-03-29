import React, {useEffect} from 'react';
import {PageHeading} from '../../../components/PageHeading';
import {HeadingWithLink} from '../../../components/HeadingLink';

const DesignPrinciples = () => {

    useEffect(() => {
        document.title = 'CMDS Website | Design Principles';
    }, []);

 
    return (
        <div>
            <PageHeading
                title="Design principles"
                introduction="The purpose of design principles is to provide the business with a foundation for all teams to aspire to, make decisions with, and measure against."
            />
            <div style={{marginTop: '48px'}}>

                <div className="cmds-docs-typography">

                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Intuitive</h2>}
                    id="intuitive"
                    />
                    <p>Usability is the core of what we do. Our product is easy to use and easy to understand, requiring minimal to no help documentation to navigate and progress to mastery.</p>

                <HeadingWithLink
                    component={<h2 className="cmds-docs-heading-size-large">Supportive</h2>}
                    id="supportive"
                    />
                    <p>Across our entire product, we design for all marketing teams. There should be a universal understanding of what to do next at any given time, and we should communicate to our users in the most synthesised, simple way. </p>

                    <HeadingWithLink
                        component={<h2 className="cmds-docs-heading-size-large">Capable</h2>}
                        id="capable"
                    />
                    <p>
                    Our product has the breadth and depth of capability for all levels of marketers. The platform should feel large enough for a marketer to grow into, but small enough to be reliable and responsive.
                    </p>

            </div>

        </div>
        </div>
    )
}

export {DesignPrinciples};