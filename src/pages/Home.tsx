import Hero from "../components/Hero";

export default function Home() {
	return (
		<section className="view">
			<Hero />
			
			<h2 className="home--section__header">Explore nossos produtos</h2>
			<p className="home--section__lead">
				Há diversas categorias para todo tipo de pessoa.
				Escolha a sua.
			</p>
		</section>
	);
}