<script lang="js">
	import Meta from 'components/layout/Meta.svelte';
	import GreebleBlock from 'components/greebles/Block.svelte';
	import GreebleExs from 'components/greebles/Exs.svelte';
	import ImageCaption from 'components/ImageCaption.svelte';
	import User from 'components/text/User.svelte';
	import Link from 'components/text/Link.svelte';
  import { uiState } from '$lib/shared.svelte.js';

	let innerWidth = $state(0);
	let idFocused = $derived(innerWidth >= 650 && uiState.modalOpen);
	const toggleId = () => {
		if (innerWidth >= 650) {
			uiState.modalOpen = !uiState.modalOpen;
		};
	};

	$effect(() => {
		if (innerWidth < 650 && uiState.modalOpen) {
			uiState.modalOpen = false;
		};
	});

</script>

<svelte:window bind:innerWidth/>

<svelte:head>
  <Meta title="about" desc='all about ceri enn, the face behind the CERiNG name'/>
</svelte:head>

<GreebleBlock text="about"/>

<h1 class="right">about me</h1>

<div class="id">
	<div class="id-cont-pitch">
		<div class="id-cont-yaw">
			<div class="id-card" class:id-card-active={idFocused} onclick={toggleId} aria-hidden="true" tabindex="-1">
				<img class="id-card-back" src="/img/about/card/back.png" alt="the back of a netizen ID card. it most notably has a PDF417 barcode and ceri's signature.">
				<img class="id-card-front" src="/img/about/card/front.png" alt="a netizen ID card for ceri enn. it has various information on it: manufacturing date, december 15th, nineteen-ninety x. id, they/she. type, angel. occupation, sysadmin. address, intranet. the serial number at the bottom is formatted like a 25-character Windows XP product key.">
				<div class="id-card-sec"></div>
			</div>
		</div>
	</div>
</div>

<div class="about-first">
	<div class="about-tray">
		<p class="about-tray-caption"><b>hey, that’s my id card! <b class="about-tray-instruct">try clicking it!<br></b></b>(illust. <User uname="mangoafterdawn"/>)</p>
	</div>

	<div class="about-opener">
		<p>hi, i’m <b>ceri</b> <span class="pronoun">they/she</span>! if you’ve found yourself on this page, you’re probably familar with my work in one or more places, such as lowiro’s <em>Arcaea</em>, the Stamina Nation ITG community, or the NotITG modcharting scene.</p>

		<p>if you’re short on time, here are some things i enjoy:</p>
		<ul>
			<li>In the Groove (open-source <i>Dance Dance Revolution</i>)</li>
			<li>web development and graphic/ui/ux design</li>
			<li>Linux distros (NixOS my beloved)</li>
			<li>info tech (IT; that’s my day job!)</li>
			<li>listening to and composing music</li>
			<li>traveling</li>
		</ul>
	</div>
</div>

<p class="center">if you want a more professional look at me, you might want to check out my <Link href="/resume">resume</Link>!</p>

<GreebleExs/>

<ImageCaption right src="/img/about/aesthetic.png" alt="an image of the Nintendo Store in New York City.">
	this <b>2005 image of the Nintendo Store in New York City</b> is, aesthetically speaking, something i hold near and dear to my heart. the “cyber urbane” design language that surrounds gen x soft club, y2k, and early frutiger aero styles is one of my favorites! 
</ImageCaption>

<p>before i get into my history, something you should know about me is that i believe that <b>nostalgia is the most powerful emotion to exist</b>. it’s the joy of our &quot;good old days&quot;, and the longing for a time which has already passed. even if we reject our past, we keep it alive through our identities. for me, it manifests through my interests and love of the aesthetics and ephemera from the turn/result of the millenium (1998-2008). since i was born at the end of 1997, this shouldn’t come as too much of a surprise!</p>

<p>as part of my fixation on nostalgia, i find myself studying these aesthetics (shoutouts <Link external href="https://cari.institute">CARI</Link>), listening to vaporwave, archiving commercials, and replaying mid-00s flash games. i also archive my self: i have a fairly complete digital footprint of my life of the last {new Date().getFullYear() - 2011} years. having access to my life through documents, pictures, notes, and videos makes recounting the past quite easy. you may stumble across hidden easter eggs around this site that are sourced from this archive. as well as commentary on why i do things the way i do them (or why i do them at all). keep your eyes open!</p>

<h2>formatives</h2>

<ImageCaption src="/img/about/realarcade.png" alt="games distributed through RealArcade: Marble Blast Gold, Sveerz, Slyder Adventures, and Gutterball 3D.">
	<b>games distributed through the RealArcade service were and still are such a massive part of my life!</b> (clockwise from top left: <i>Marble Blast Gold</i>, <i>Sveerz</i>, <i>Slyder Adventures</i>, <i>Gutterball 3D</i>)
</ImageCaption>

<p>i grew up in the midst of a transforming world, one that was making technological bounds towards accessible personal computing. within the span of elementary school alone, i got to experience the phasing out of DOS, the rise of Web 2.0, and friends with the first iPhones in hand. being privileged enough to have near-constant access to these advances in tech in and the new share-centric web got me interested in how these systems work. the heavily-encouraged customization of everything also laid some of the groundwork for my later interests in NixOS and webdev/design!</p>

<p>i’m not very big on franchises, but Wayne Lytle’s Animusic and the original In the Groove release were and continue to be massive influences on my work and my identity. the same can be said for free-to-play games made with macromedia (adobe) flash, which, although i never learned to use, still played a massive role in my upbringing. i don’t know how many thousands of collective hours i have on Shockwave.com or in games distributed by RealArcade, but it’s probably more time than everything else in my Steam library combined.</p>

<ImageCaption right src="/img/about/flipnote.png" alt="various stick figure characters in a screenshot from a Flipnote.">
	a screenshot from my <b>Flipnote parody series of <i>The Suite Life on Deck</i></b>, which featured characters of users on Hatena. uploaded near the end of 2010.
</ImageCaption>

<h2>growth</h2>

<p>despite the rapid acceleration of technology and social connectivity through the 2000s, i was an unfortunate victim to early parental controls and limited access to Things™. for better or worse, i missed out on a large part of an otherwise universally shared zillenial culture that i’m still trying to catch up on. i still managed to keep myself occupied with my very first personal devices, a Nintendo DS Lite and subsequent DSi- i very quickly got into Pokémon (gen IV my beloved) and made a few friends making animations on <Link external href="https://archive.sudomemo.net/user/59ABF6D0094F397F@DSi">Flipnote Hatena</Link>.</p>

<ImageCaption right src="/img/about/inspiron.png" alt="a Dell Inspiron 530.">
	a <b>Dell Inspiron 530, the third incarnation of the family computer.</b> before this, i used some Dell Dimension with Windows XP, and prior to that, some eggshell tower that ran some form of Windows 9X.
</ImageCaption>

<p>in the time that i did have on the family Inspiron 530, i started experimenting with music production in Acoustica Mixcraft. Animusic had gotten me into the idea of composing, as well as playing percussion in my school’s symphonic band. not too long after, i began using FL Studio, where some of my first tracks would be Sytrus-riddled arrangements of music we played during concerts.</p>

<p>soon enough, i moved on from handheld consoles and got my very first netbook- an Acer Aspire One. being a netbook, it wasn’t the most performant thing ever, but it had just enough graphics memory to play some of the games in my backlog: Portal (and its sequel), Shatter, Q.U.B.E., and Antichamber, to name a few. i was also able to start writing music almost every day, and even started uploading my work to SoundCloud.</p>

<h2>dreams</h2>

<ImageCaption src="/img/itg/upsell/nj1-3.png" alt="an in-game screenshot of the third stage of NJSRT, Railgun Roulette. Kaden floats at the bottom-center of the screen, casting a spell card while a ring of colorful arrows surrounds him. the spell card reads: Elementalism: Cloud to Ground.">
  an <b>in-game screenshot of the third stage of NJSRT, <i>Railgun Roulette</i>.</b> this was the first modfile i finished for the tournament. i think it still holds up very well!
</ImageCaption>

<p>a bit of time after starting college, i had once again stumbled onto the ITG mods scene, asserting itself as my Monthly Hyperobsession. except, it didn’t last for just one month this time. for about eight years prior, i had developed a loose idea of what would eventually become <Link href="/itg/njsrt">NJSRT</Link>, a mods sightreading tournament. my mind had run wild watching the <Link external href="https://www.youtube.com/watch?v=qqF4JfB1xIE">Phantasm stage</Link> of <i>WinDEU Loves You: The Redemption</i>, and over the years i yearned to make something just as mind-blowing. over the course of a year, NJSRT finally became reality near the end of 2018. the outpouring of support from the mods community was incredible. finally, after years of orbiting around a game i was so passionate about, i felt like i finally had a place to call home.</p>

<p>being that these kinds of SRT events were held at the then bi-annual <Link external href="https://rip.ddrillini.club">Rumble in the Prairie</Link> at the University of Illinois Urbana-Champaign, i felt inspired to host an SRT there myself. i had heard about Rumble in the Prairie through events like the <i>WinDEU Hates You</i> series, and realized that i had the opportunity to uplift a few other people in the community that i wanted the world to see. so, in 2019, i wrote and directed <Link href="/itg/misfits"><i>Misfits in the Prairie</i></Link>, my second SRT, a massive success.</p>

<p>around this time, i was also offered a job at lowiro to contribute to <Link external href="https://arcaea.lowiro.com"><i>Arcaea</i></Link>. i had been playing the game for a number of months and had expressed a wish to work on the game, so i was over the moon. i ended up writing a total of 68 charts over the course of five years, with some making their way to the Nintendo Switch release of the game. i even got to chart to some of my favorite songs, like <Link external href="https://www.youtube.com/watch?v=SqyThrav2cs">Astra walkthrough</Link> and <Link external href="https://www.youtube.com/watch?v=EoghDcMfYKc">〇、</Link>!</p>

<ImageCaption right src="/img/about/sc3.jpg" alt="a group photo of the Stamina Nation community, taken at Stamina Con 3.">
  <b>the group photo from Stamina Con 3</b>, the most recent Stamina Nation event! this community has brought me so much joy in the last few years.
</ImageCaption>

<h2>newlife</h2>

<p>i ended up laying low for a few of years after my time in the spotlight. i stopped making ITG content for a while to prioritize organizing my life and taking somewhat better care of myself. however, i started playing ITG on a pad every other day, shifting away from ITG mods content in favor of stamina and tech.	eventually, i ended up pivoting to mainly writing that type of content, too. as of now, i’ve released two well-recieved <Link href="/itg/stamina">stamina packs</Link> that have been featured in various ITG events, and have collaborated with a bunch of people in the Stamina Nation community!</p>

<GreebleExs/>

<p>recently, i’m starting to focus more on self-actualizing, both irl and here in my little corner of the internet! i’ve realized so much about myself just in the past year (blogpost on that soon), and i’m excited to begin sharing more and more with you. i highly suggest you subscribe to my <Link href="/rss.xml">RSS feed</Link>...don’t miss out on anything!</p>