import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import prettyName from '@/utilities/prettyName';

export function PokedexRowSeven() {
	const { data, isLoading, isError } = useQuery({
		queryKey: ['pokedex-row-seven'],
		queryFn: async () => {
			const rowStart = 144;
			const res = await axios.get(
				`https://pokeapi.co/api/v2/pokemon?limit=7&offset=${rowStart}`,
			);
			return res.data;
		},
	});

	if (isLoading)
		return (
			<div style={{ width: '100%' }}>
				<p>Loading...</p>
			</div>
		);
	if (isError)
		return (
			<div style={{ width: '100%' }}>
				<p>Something went wrong!</p>
			</div>
		);

	const rowData = data.results.map((pokemon: any) => {
		const { url } = pokemon;
		const id = url.split('/')[6];
		const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

		return (
			<div key={pokemon.name}>
				<div className='nes-container is-rounded with-title'>
					<Link
						href={`/dream-world/${pokemon.name}`}
						target='_blank'
						style={{
							display: 'flex',
							flexDirection: 'column',
							justifyContent: 'center',
							alignItems: 'center',
						}}
					>
						<Image
							src={imageUrl}
							alt={pokemon.name}
							width={96}
							height={96}
							className='rounded-sm'
						/>
					</Link>
					<Link
						className='nes-badge'
						target='_blank'
						href={`/dream-world/${pokemon.name}`}
					>
						<span className='is-dark'>{prettyName(pokemon.name)}</span>
					</Link>
				</div>
			</div>
		);
	});

	return <>{rowData}</>;
}

export default PokedexRowSeven;
