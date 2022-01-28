import React, {useEffect} from 'react';
import {ComponentDoc} from '../ComponentDoc';
import {AvatarPreview} from './AvatarPreview';
import {AvatarExamples} from './AvatarExamples';
import {Guideline} from '../../../components/Guideline';

export const AvatarDocument = ({routeProps}: any) => {
    useEffect(() => {
        document.title = 'CMDS Website | Avatar';
    }, []);

    return (
        <div>
            <ComponentDoc
                routeProps={routeProps}
                name="Avatar"
                previewSlot={<AvatarPreview />}
                exampleSlot={<AvatarExamples />}
            />
        </div>
    );
};
