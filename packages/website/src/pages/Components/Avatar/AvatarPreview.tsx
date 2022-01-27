import React, {useEffect, useState} from 'react';
import {Avatar} from '@cmds/avatar';

export const AvatarPreview = () => (
    <React.Fragment>
        <div className="cmds-g-layout-grouping">
            <Avatar
                id="avatar-example"
                size="large"
                name="Georgie Cooke"
                avatarUrl="https://secure.gravatar.com/avatar/beb3f11c01e185260c554cfea6f6b037?d=404&s=70"
                hasValidAvatarUrl={true}
                isActive={true}
            />
            <Avatar
                id="avatar-example-3"
                size="large"
                name="Samantha Crome"
                hasValidAvatarUrl={false}
            />
        </div>
    </React.Fragment>
);

