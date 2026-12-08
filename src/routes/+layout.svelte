<script lang="ts">
	import "./layout.css";
	import { onMount } from "svelte";
	import { dev } from "$app/environment";
	import { initReduceMotion } from "$lib/motion";
	import { injectAnalytics } from "@vercel/analytics/sveltekit";
	import { injectSpeedInsights } from "@vercel/speed-insights/sveltekit";

	injectAnalytics({ mode: dev ? "development" : "production" });
	injectSpeedInsights();

	let { children } = $props();

	onMount(initReduceMotion);
</script>

<svelte:head>
	<meta
		name="keywords"
		content="Autonomous, Robotics, Club, ARC, UAV, UGV, Autonomous Vehicles, Robotics"
	/>
	<link rel="icon" href="/logos/logooo.png" />
	<link rel="alternate" type="application/rss+xml" title="Autonomous Robotics Club" href="/rss.xml" />
	<script
		defer
		src="https://umami.sirblob.co/script.js"
		data-website-id="46476793-0363-4cb7-8fbc-cb29dba94e03"
	></script>
</svelte:head>

{@render children()}
