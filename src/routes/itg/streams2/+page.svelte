<script lang="js">
	import Meta from 'components/layout/Meta.svelte';
  import Chart from 'components/Chart.svelte';
	import _data from 'src/data/packs/streams2/pack.json';
  import PackLogo from 'src/data/packs/streams2/logo.png';

	import GreebleLine from 'components/greebles/Line.svelte';
	import GreebleBlock from 'components/greebles/Block.svelte';
	import Action from 'components/Action.svelte';

  const getMainChart = (song) => {
    return song.difficulties.filter(x => x.slot === "Challenge")[0];
  }

  // functions to sort by
  const getDiff = song => getMainChart(song).difficulty;
  const isMix = song => song.songType === 1;
  const getTitle = song => song.titletranslit ? song.titletranslit : song.title;
  const getBpm = song => {
    const [dMin, dMax] = song.displaybpm;
    const detail = getMainChart(song).detail ? getMainChart(song).detail: "";
    let bpm = Math.round(dMax);
    let strBpm = bpm.toString();

    if (detail.includes("@")) {
      let [_, atBpm] = detail.split('@');
      bpm = atBpm;
      strBpm = atBpm;
    } else if (dMin !== dMax) {
      strBpm = `${Math.round(dMin)} - ${bpm}`;
    }
    return strBpm;
  }

  // sort data
  let sortMode = "bpm"
  let data = _data;
  const sortData = (type) => {
    if (type === "bpm") {
      sortMode = "bpm"
      data = data
        .sort((a,b) => getDiff(a) - getDiff(b))
        .sort((a,b) => getBpm(a) - getBpm(b))
    } else if (type === "diff") {
      sortMode = "diff"
      data = data
        .sort((a,b) => getBpm(a) - getBpm(b))
        .sort((a,b) => getDiff(a) - getDiff(b))
    } else if (type === "alpha") {
      sortMode = "alpha"
      data = data
        .sort((a,b) => getTitle(a).localeCompare(getTitle(b), 'en', {'sensitivity': 'base'}))
    }
    data = data.sort((a,b) => isMix(a) - isMix(b))
  }

  // inital sort
  sortData("bpm");
</script>

<svelte:head>
  <Meta title="CERiSTREAMS 2" desc="the second entry in CERiNG's mainline stamina series"/>
</svelte:head>

<GreebleBlock text="stamina :: 02"/>

<div class="spacer center">
  <enhanced:img class="itg-logo" src={PackLogo} alt="CERiSTREAMS"/>
</div>

<div class="actions-spread spacer2x">
  <Action href="https://github.com/cerisyl/itg-releases/raw/main/packs/CERiSTREAMS%202.zip" text="download" icon=""/>
  <Action href="https://www.dropbox.com/scl/fi/pp44wh8bvwlj93gh90v3p/CERiSTREAMS-2.zip?rlkey=qnbah1d5bfz0drhlewl2ipagq&st=pmdl7lsx&dl=1" text="mirror 1" icon=""/>
  <Action href="https://drive.google.com/file/d/1wLlgMQlfS0EpWGl7uLnhcFYcfcZw2FMS/view?usp=sharing" text="mirror 2" icon=""/>
</div>

<div class="double spacer">
  <div class="double-left grow-2">
    <GreebleLine text="what is this?"/>
    <p><b>CERiSTREAMS 2</b> is the second entry in the mainline stamina series.</p>
    <p>This pack continues upon the focus of the series to introduce new and existing ITG players into the stamina genre. Main difficulties range from 7 to 17, and song BPMs range from 120 to 195.</p>
  </div>
  <div class="double-right">
    <GreebleLine text="quick facts"/>
    <ul>
      <li><b>25</b> songs with <b>full difficulties</b></li>
      <li><b>3</b> original, marathon-length mixes</li>
      <li><b>50</b> featured artists</li>
      <li><b>5</b> stamtech Edit charts</li>
      <li><b>Over 5,000</b> measures of streams</li>
      <li>Featured across <b>Stamina RPG</b>, <b>East Coast Stamina</b>, and <b>ITL Online</b></li>
    </ul>
    <p>released <b>25 October 2026</b></p>
  </div>
</div>

<GreebleBlock text="songlist"/>

<div class="itg">
  <div class="gaps-space">
    <div class="gaps-8"></div>
    <div class="togglebar-outer">
      <p class="togglebar-label">sort by</p>
      <div class="togglebar">
        <button onclick={() => {sortData("bpm")}} class:togglebar-on={sortMode === "bpm"} class="togglebar-first">bpm</button>
        <button onclick={() => {sortData("diff")}} class:togglebar-on={sortMode === "diff"} class="togglebar-piece">difficulty</button>
        <button onclick={() => {sortData("alpha")}} class:togglebar-on={sortMode === "alpha"} class="togglebar-piece">alphabetical</button>
      </div>
    </div>
  </div>
  {#each data as song (song.sid)}
    <Chart pack="streams2" {song}/>
  {/each}
</div>