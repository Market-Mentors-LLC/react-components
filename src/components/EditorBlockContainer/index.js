import React from 'react';
import styles from './styles.module.css';

export const EditorBlockContainer = ( props ) => {
    const {
        blockName,
        blockProps,
        blockSettings,
        children
    } = props;
    return <div {...blockProps} >
        <div className={styles['editor-block-header']} >
            <strong>{blockName}</strong>
            {blockSettings}
        </div>
        <div className={styles['editor-block-content']}>
            {children}
        </div>
    </div>;
};