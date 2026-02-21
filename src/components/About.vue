<script setup>

</script>

<template>
	<section class="about">
		<div class="about-text">
			<h1>About Chelsea Football Club</h1>
			<p>
				Chelsea Football Club, founded in 1905, is one of the most successful and high-profile teams in English football. Based in Fulham, London, they have played at their iconic home ground, Stamford Bridge, since their inception.
			</p>

			<p>
				As of early 2026, Chelsea is navigating a new era under head coach Liam Rosenior, who was appointed in January 2026. The club is owned by the BlueCo consortium, led by Todd Boehly and Clearlake Capital. The squad features stars like Cole Palmer, Enzo Fernández, João Pedro (current top scorer), and captain Reece James.
			</p>

			<p>
				Recent achievements include winning the 2025 UEFA Conference League and their second FIFA Club World Cup title in 2025. Chelsea’s history is often divided into the "pre-Abramovich" and the modern era. Their first major breakthrough came in 1955 when they won the First Division title under Ted Drake, and the club continued to grow through the 60s and 70s, winning the FA Cup in 1970 and the Cup Winners' Cup in 1971.
			</p>

			<p>
				During the Abramovich era (2003–2022) the club became a global powerhouse, winning multiple Premier League titles and UEFA Champions Leagues in 2012 and 2021.
			</p>
		</div>

		<aside class="about-images">
			<img src="/src/assets/Chelsea_1911-12.jpg" alt="Chelsea team 1911-12" class="about-image historical" />
			<img src="/src/assets/trophies.avif" alt="Chelsea trophies" class="about-image stadium" />
		</aside>
	</section>
</template>

<style scoped>
.about{
	display: grid;
	grid-template-columns: 1fr 360px;
	gap: 1.5rem;
	align-items: start;
	padding: 1.25rem 2rem;
	color: #fff;
	border-radius: 8px;
}

.about-text h1{
	margin: 0 0 0.5rem 0;
}

.about-text p{
	line-height: 1.5;
	margin: 0 0 0.75rem 0;
}

.about-images{
	display: flex;
	flex-direction: column;
	gap: 0.75rem;
}

.about-image{
	height: auto;
	border-radius: 6px;
	box-shadow: 0 6px 18px rgba(0,0,0,0.25);
}

</style>