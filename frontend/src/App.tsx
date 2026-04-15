import './styles.css';
import { useState } from 'react';
import { Theme } from '@radix-ui/themes';
import { PlusIcon } from '@radix-ui/react-icons';
import { TermekList } from './components/TermekList';
import { NewTermek } from './components/NewTermek';

export default function App() {
	const [refreshKey, setRefreshKey] = useState(0);

	const onCreated = () => {
		setRefreshKey((k) => k + 1);
	};

	return (
		<Theme>
			<div style={{ maxWidth: 980, margin: '24px auto', padding: 12 }}>
				<header style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
					<PlusIcon />
					<h1>Termékkezelő frontend</h1>
				</header>

				<section style={{ marginTop: 12 }}>
					<h2>Új termék</h2>
					<NewTermek onCreated={onCreated} />
				</section>

				<section style={{ marginTop: 24 }}>
					<h2>Terméklista</h2>
					<TermekList key={refreshKey} />
				</section>
			</div>
		</Theme>
	);
}
