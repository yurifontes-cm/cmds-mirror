import React, {useEffect} from 'react';
import {Link} from 'react-router-dom';
import {ComponentDoc} from '../ComponentDoc';
import {ButtonPreview} from './ButtonPreview';
import {ButtonExamples} from './ButtonExamples';
import {Guideline} from '../../../components/Guideline';

const ButtonDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Button';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Button"
                previewSlot={<ButtonPreview />}
                techSpecDescription={
                    {'icon-button':
                        <React.Fragment>
                            <p>
                                The IconButton allows you to create a button with just an <Link to="/components/icon">Icon</Link> in
                                it, which has almost all of the standard properties available to a Button.
                            </p>
                        </React.Fragment>
                    }
                }
                guideSlot={
                    <Guideline title="Guidelines">
                        <React.Fragment>
                            <p>There should only be one primary button on a page at a time, and it should take the user to the next step in the flow.</p>
                            <p>
                                Multiple versions of the secondary button can appear on a page, but it’s generally not
                                recommended to have them sitting next to each other.
                            </p>
                            <p>
                                The link appearance should only be used in paragraphs of text. The link secondary appearance should be used alongside
                                primary buttons when the user needs to select one of the two options.
                            </p>
                        </React.Fragment>
                    </Guideline>
                }
                exampleSlot={<ButtonExamples />}
            />
        </div>
    );
};

export {ButtonDocument};
