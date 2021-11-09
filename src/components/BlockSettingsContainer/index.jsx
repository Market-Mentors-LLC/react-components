import React from 'react';
import styles from './styles.module.css';
import { Icons8Settings as Icon } from '../Icon/index.jsx';
import { motion, useDragControls } from 'framer-motion';

export const BlockSettingsContainer = ( props ) => {
	const {
		active,
		onClick,
		children
	} = props;

	const dragControls = useDragControls();

	return <div
		className={styles['block-settings-container']}
		data-interactable-active={active}
	>
		<motion.button
			className={styles['block-settings-control']}
			onClick={onClick}
			animate={active ? 'open' : 'closed'}
			variants={{
				open: {
					backgroundColor: 'var(--mm-purple)',
					fill: '#777',
				},
				closed: {
					backgroundColor: '#ddd',
					fill: '#333',
				}
			}}
			transition={{
				duration: .2,
				ease: "easeInOut"
			}}
		>
			<motion.div
				className={styles['icon-animation']}
				animate={active ? 'open' : 'closed'}
				variants={{
					open: {
						transform: 'rotate3d(0,0,1,45deg)'
					},
					closed: {
						transform: 'rotate3d(0,0,1,1deg)'
					}
				}}
				transition={{
					duration: .2,
					ease: "easeInOut"
				}}
			>
				<Icon />
			</motion.div>
		</motion.button>
		<motion.div
			drag={true}
			dragControls={dragControls}
			dragListener={false}
			animate={active ? 'open' : 'closed'}
			variants={{
				open: {
					pointerEvents: 'all',
					opacity: 1,
					x: 0,
					y: 4
				},
				closed: {
					pointerEvents: 'none',
					opacity: 0,
					x: 1,
					y: 32
				}
			}}
			transition={{
				duration: .2,
				ease: "easeInOut"
			}}
			className={styles['block-settings']}
		>
			<header
				onPointerDown={( e ) => {
					dragControls.start( e );
				}}
			>
				<h2>Block Settings</h2>
			</header>
			{children}
		</motion.div>
	</div>;
};