import React, {PureComponent} from 'react';
import {CodeBlock} from '../CodeBlock';
import './List.scss';

class List extends PureComponent {
    render() {
        return (
            <div className="doc-o-content">
                <div className="doc-o-container">
                    <h1 className="doc-h1">List</h1>
                    <p>
                        There are two options for lists: a regular list (bullets), or a numbered list.
                    </p>
                </div>
                <div>
                    <div className="doc-o-container">
                        <h2 className="doc-h2">Bulleted list (default)</h2>
                        <CodeBlock>
                            {`<ul class="cmds-list">
    <li>List item</li>
</ul>`}
                        </CodeBlock>
                        <h3 className="doc-h3">Example 1</h3>
                        <ul class="c-list">
                            <li>Red</li>
                            <li>Orange</li>
                            <li>Yellow</li>
                            <li>Green</li>
                            <li>Blue</li>
                            <li>Indigo</li>
                            <li>Violet</li>
                        </ul>
                        <h3 className="doc-h3">Example 2</h3>
                        <ul class="c-list">
                            <li>Bacon ipsum dolor amet chicken capicola t-bone, turkey sausage ball tip jerky. Bacon pork chop chicken, salami tri-tip tenderloin short ribs short loin jowl.</li>
                            <li>Shank landjaeger kevin biltong tri-tip drumstick chicken pork t-bone pork chop leberkas. Jerky porchetta landjaeger, cow corned beef strip steak frankfurter pork loin jowl tri-tip shoulder meatloaf sausage pastrami.</li>
                            <li>Rump prosciutto bresaola meatball porchetta. Ribeye turducken porchetta, boudin landjaeger frankfurter spare ribs kielbasa fatback rump shoulder meatball biltong.</li>
                            <li>Turkey flank pork belly, cow fatback sirloin rump leberkas strip steak pig buffalo venison.</li>
                        </ul>
                    </div>
                </div>
                <div>
                    <div className="doc-o-container">
                        <CodeBlock>
                            {`<ol class="cmds-numbered-list">
    <li>List item</li>
</ol>`}
                        </CodeBlock>
                        <h2 className="doc-h2">Numbered list</h2>
                        <h3 className="doc-h3">Example 1</h3>
                        <ol class="c-numbered-list">
                            <li>Red</li>
                            <li>Orange</li>
                            <li>Yellow</li>
                            <li>Green</li>
                            <li>Blue</li>
                            <li>Indigo</li>
                            <li>Violet</li>
                        </ol>
                        <h3 className="doc-h3">Example 2</h3>
                        <ol class="c-numbered-list">
                            <li>Bacon ipsum dolor amet chicken capicola t-bone, turkey sausage ball tip jerky. Bacon pork chop chicken, salami tri-tip tenderloin short ribs short loin jowl.</li>
                            <li>Shank landjaeger kevin biltong tri-tip drumstick chicken pork t-bone pork chop leberkas. Jerky porchetta landjaeger, cow corned beef strip steak frankfurter pork loin jowl tri-tip shoulder meatloaf sausage pastrami.</li>
                            <li>Rump prosciutto bresaola meatball porchetta. Ribeye turducken porchetta, boudin landjaeger frankfurter spare ribs kielbasa fatback rump shoulder meatball biltong.</li>
                            <li>Turkey flank pork belly, cow fatback sirloin rump leberkas strip steak pig buffalo venison.</li>
                        </ol>
                    </div>
                </div>

            </div>
        );
    }
}

export {List};
