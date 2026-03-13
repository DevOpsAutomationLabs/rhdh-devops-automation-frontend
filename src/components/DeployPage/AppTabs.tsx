
import React from 'react';
import useAsync from 'react-use/lib/useAsync';
import { configApiRef, useApi } from '@backstage/core-plugin-api';
import { useState, useEffect, useRef } from 'react';
import { EnvironmentDiv } from './EnvDiv';
import { Environments } from './Environments';
import { InterfaceApplicationInfo } from '../../api/deploy/types';

export const AppTabs = ({ apps }: { apps: InterfaceApplicationInfo[] }) => {
	const config = useApi(configApiRef);
	const SYS_INFO_BACKEND_URL = 'backend.baseUrl';

	const [environments, setEnvironments] = useState<string[]>([]);
	const [activeApp, setActiveApp] = useState<InterfaceApplicationInfo | null>(null);
	const loading = useState<boolean>(false);
	const error = useState<string | null>(null);
	const firstLoad = useRef<boolean>(true);
	const [showArrows, setShowArrows] = useState(false);
	const [scrollPosition, setScrollPosition] = useState(0);
	const scrollAmount = 100;
	const containerRef = useRef<HTMLDivElement>(null);


	if (firstLoad.current && apps && apps.length > 0) {
		firstLoad.current = false;
		setActiveApp(apps[0]);
	}


	const handleProjectClick = (app) => {
		setActiveApp(app);

	};


	useEffect(() => {
		const checkOverflow = () => {
			if (containerRef.current) {
				setShowArrows(containerRef.current.scrollWidth > containerRef.current.clientWidth);
				containerRef.current.scrollLeft = 0;
			}
		};
		checkOverflow();
		window.addEventListener('resize', checkOverflow);
		return () => window.removeEventListener('resize', checkOverflow);
	}, [apps]);

	const scrollLeft = () => {
		if (containerRef.current) {
			containerRef.current.scrollLeft = Math.max(containerRef.current.scrollLeft - scrollAmount, 0);
		}
	};

	const scrollRight = () => {
		if (containerRef.current) {
			containerRef.current.scrollLeft = Math.min(
				containerRef.current.scrollLeft + scrollAmount,
				containerRef.current.scrollWidth - containerRef.current.clientWidth
			);
		}
	};

	return (
		<div style={{ position: 'relative', width: '100%' }}>
			<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
				{showArrows && (
					<button onClick={scrollLeft} style={{ cursor: 'pointer', marginRight: '5px' }}>
						&lt;
					</button>
				)}
				<div
					ref={containerRef}
					style={{
						display: 'flex',
						overflowX: 'auto',
						overflowY: 'hidden',
						justifyContent: 'flex-start',
						marginBottom: '20px',
						width: '60vw', // Matches <Environment>'s width
						padding: '0 10px',
						//backgroundColor: '#f9f9f9', // Optional: background to distinguish tabs
						//border: '1px solid #ddd', // Optional: border styling for tabs container
						borderRadius: '5px',
					}}
				>
				
					{apps.map((app: InterfaceApplicationInfo) => (
						<button
							key={app.name}
							style={{
								padding: '10px 20px',
								backgroundColor: activeApp === app.name ? '#0277bd' : '#e0f7fa', // Selected vs. unselected background
								color: activeApp === app.name ? '#fff' : '#0277bd', // Adjust text color for better contrast
								border: activeApp === app.name ? '2px solid #004c8c' : '1px solid #ddd', // Highlight selected with a bold border
								cursor: 'pointer',
								borderRadius: '5px',
								margin: '0 5px',
								boxShadow: activeApp === app.name ? '0 4px 8px rgba(0, 0, 0, 0.2)' : 'none', // Add shadow to the selected button
								transition: 'all 0.3s ease', // Smooth transition when state changes
							}}
							onClick={() => handleProjectClick(app)}
						>
							{app.name}
						</button>
					))}
				</div>
				{showArrows && (
					<button onClick={scrollRight} style={{ cursor: 'pointer', marginLeft: '5px' }}>
						&gt;
					</button>
				)}
			</div>
			<Environments app={activeApp} />
		</div>
	);
}

