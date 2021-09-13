import React, { useState, useEffect } from 'react';
import styles from './styles.module.css';

export const ToggleControl = ( props ) => {
    const {
        tag,
        initialState,
        onChange
    } = props;

    const [state, setstate] = useState( initialState );

    const onCheckedChange = () => {
        setstate( !state );
    };

    useEffect( () => {
        onChange( state );
    } );

    return <div className={styles.toggleControl} >
        <div className={styles.slideBox}>
            <input
                type="checkbox"
                id={tag} name={tag}
                value={tag}
                checked={state}
                onChange={onCheckedChange}
            />
            <label htmlFor={tag}></label>
        </div>
        <span className="control-label">{tag}</span>
    </div>;
};