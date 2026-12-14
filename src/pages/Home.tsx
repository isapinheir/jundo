import Hero from "../components/Hero";
import CategoryCard from "../components/CategoryCard";

export default function Home() {
	return (
		<section className="view">
			<Hero />

			<h2 className="home--section__header">Explore nossos produtos</h2>
			<p className="home--section__lead">
				Há diversas categorias para todo tipo de pessoa.
				Escolha a sua.
			</p>

			<div className="home--cards">
				<CategoryCard
					category="Jade"
					description="Descrição"
					$iconVariant='jade'
				/>
				<CategoryCard
					category="Lótus"
					description="Descrição"
					$iconVariant='lotus'
				/>
				<CategoryCard
					category="Neko"
					description="Descrição"
					$iconVariant='neko'
					
				/>
			</div>

			<h2 className="home--section__header">Explore nossos produtos</h2>
			<p className="home--section__lead">
				Há diversas categorias para todo tipo de pessoa.
				Escolha a sua.
			</p>

			<div className="home--cards">
				<CategoryCard
					category="Jade"
					description="Descrição"
				/>
				<CategoryCard
					category="Lótus"
					description="Descrição"
				/>
				<CategoryCard
					category="Neko"
					description="Descrição"
				/>
			</div>

		</section>
	);
}